
import {getReaderArticle,getReaderArticleBySlug} from './readerArticleService'

export type ArticleBlock = |{type:'paragraph';html:string}
    |{type:'heading';level:'h2'|'h3';text:string}
    |{type:'image';src:string;caption:string}
    |{type:'quote';text:string}
    |{type:'list';items:string[]}
    |{type:'video';src:string;};
export interface RelatedArticle{
    title:string;
    link:string;
    thumbnail:string;
}
export interface ArticleDetailData {
    title:string;
    category:string;
    categoryRoute:string;
    sapo:string;
    author:string;
    pubDate:string;
    blocks:ArticleBlock[];
    tags:string[];
    related:RelatedArticle[];
}
export const toInterRoute = (originalUrl:string):string=>{
    if(!originalUrl){
        return '/';
    }
    if(originalUrl.startsWith('/bai-viet/')){
        return originalUrl;
    }
    const slug = originalUrl.replace(/^https?:\/\/([a-z0-9-]+\.)?tienphong\.vn\//, '')
        .replace(/^\/+/, ''); // chuyển link của tienphong thành route có thể sử dụng
    return `/bai-viet/${slug}`;
}
const extractImage = (img:Element|null):string=>{
    if(!img){
        return '';
    }
    const candidate =[img.getAttribute('data-src')
    ,img.getAttribute('data-original'),
    img.getAttribute('src')];
    for(const url of candidate){
        //lấy url ảnh của tienphong
        if(url&&!url.startsWith('data:image')){
            return url.trim();
        }
    }

    return '';
}
//hàm fetch để link tới đâu thì ta crawl tới đó đưa data về để sử dụng
export const fetchArticleDetail = async (slug:string):Promise<ArticleDetailData> => {
    const cleanSlug = slug.replace(/^\/+/,'');
    if(cleanSlug.startsWith('ban-doc-')){//chạy bạn đọc làm báo trước nếu phải thì đưa vào form viết báo
        const readerPost = getReaderArticleBySlug(cleanSlug);
        if(!readerPost){
            throw new Error('Không tìm thấy bài viết bạn đọc này');
        }

        const blocks:ArticleBlock[]=[...readerPost.blocks];
        const related:RelatedArticle[]=getReaderArticle().filter((item)=>item.slug!==cleanSlug).slice(0,4).map((item)=>({
            title: item.title,
            link: toInterRoute(item.slug),
            thumbnail: item.thumbnail,
        }));

        if(readerPost.editHistory.length>0){ //danh sách người chỉnh sửa
            const editor = Array.from(new Set(readerPost.editHistory.map((item)=>item.editName))).join(', ');
            blocks.push({type:'quote',text:`Bài viết có sự đóng góp chỉnh sửa của: ${editor} (${readerPost.pubDate})`
            });
        }

        return {title:readerPost.title,category:readerPost.category,categoryRoute: readerPost.categoryRoute, sapo: readerPost.sapo, author: readerPost.author, pubDate: readerPost.pubDate, blocks, tags: readerPost.tags, related};
    }

    const response = await fetch(`/api-rss/${cleanSlug}`);//sử dụng api-rss
    if(!response.ok){
        throw new Error('Không thể tải nội dung bài viết');
    }
    const htmlString= await response.text();
    const parser = new DOMParser();// domparser chuển thì file xml đề json để sử dụng
    const doc = parser.parseFromString(htmlString, 'text/html');
    const title = doc.querySelector('h1.article__title, h1.cms-title, h1')?.textContent?.trim()||'';
    const breadcrumb = doc.querySelector('.article__breadcrumb a, .breadcrumb a');
    const category = breadcrumb?.textContent?.trim()||'Tin tức';
    const categoryHref = breadcrumb?.getAttribute('href')||'';
    //do trong tienphong các danh mục cha và con thì chia làm 2 cấp /cha/con thì trong route xử lí 1 cấp nếu muốn lấy con thì split ra tìm đến các con bên dưới
    const lastHref = categoryHref.replace(/^https?:\/\/(www\.)?tienphong\.vn/, '').replace(/\.tpo$/, '').split('/').filter(Boolean).pop();
    const categoryRoute = lastHref?`/${lastHref}`:'/';
    const sapo = doc.querySelector('.article__sapo, .cms-desc')?.textContent?.trim()||'';
    const author = doc.querySelector('.article__author .author, .article__author, .cms-author')?.textContent?.trim()||'';
    const pubDate = doc.querySelector('.article__time time, .article__time, time.cms-date')?.textContent?.trim()||'';

    //gom tin tức liên quan lại
    const relatedMap = new Map<string,RelatedArticle>();
    doc.querySelectorAll('[class*="relate"] a,.inner-article a, .article__body article a, .cms-body article a').forEach((a)=>{
        const href = a.getAttribute('href')||'';
        const titleText = a.textContent?.trim()||a.getAttribute('title')||'';
        if(!href||!titleText||titleText.length<15){
            return;
        }
        if(!href.includes('.tpo')&&!href.includes('-post')){
            return;
        }
        const route = toInterRoute(href);
        if(!relatedMap.has(route)){
            const wrap = a.closest('.story, li, article')||a.parentElement?.parentElement;
            const thumbnail =wrap&&wrap.querySelectorAll('a[href*=".tpo"], a[href*="-post"]').length<=2?extractImage(wrap.querySelector('img')):'';
            relatedMap.set(route,{title: titleText, link: route, thumbnail})

        }

    });

    //phần body của bài viết
    const bodyEl = doc.querySelector('.article__body, .cms-body');
    const blocks:ArticleBlock[] =[];
    if(bodyEl){//parse từng element trong phần thân bài viết
        bodyEl.querySelectorAll('script, style, .banner, .ads, article, .story, .inner-article, .box-news,[class*=relate]').forEach((el)=>el.remove());
        Array.from(bodyEl.children).forEach((el)=>{
            const tag = el.tagName.toLowerCase();
            const img = el.querySelector('img');
            //khối hình ảnh figure, table class="picture", hoặc <p> chỉ chứa img thì lôi hình về
            if(tag==='figure'||el.classList.contains('picture')||(tag==='p'&&img&&!el.textContent?.trim())){
                const src = extractImage(img);
                const caption =el.querySelector('figcaption, .caption, .img-caption')?.textContent?.trim()||img?.getAttribute('alt')?.trim()||'';
                if(src){
                    // nếu nó là cái src của image thì add src caption vào block
                    blocks.push({type:'image',src, caption});
                }
                return;
            }
            //tiêu đề phụ
            if(tag==='h2'||tag==='h3'){
                const text = el?.textContent?.trim()||'';
                if(text){
                    blocks.push({type:'heading',level:tag,text});
                }
                return;
            }
            //trích dẫn
            if(tag==='blockquote'||el.classList.contains('quote')){
                const text = el?.textContent?.trim()||'';
                if(text){
                    blocks.push({type:'quote',text});
                }
                return;
            }
            //danh sách
            if(tag==='ul'||tag==='ol'){
                const items = Array.from(el.querySelectorAll('li')).map((li)=>li.textContent?.trim()||'').filter(Boolean);
                if(items.length>0){
                    blocks.push({type:'list',items});
                }
                return;

            }
            // vide hoặc là iframe
            const frame = el.querySelector('iframe, video');
            if(frame || tag==='iframe'||tag==='video'){
                const src = frame?.getAttribute('src')||
                    frame?.getAttribute('data-src') ||
                    el.getAttribute('src')||'';
                if(src){
                    blocks.push({type:'video',src});
                }
                return;
            }

            const article =Array.from(el.querySelectorAll('a[href*=".tpo"], a[href*="-post"]'));
            if(article.length>0){ //nếu tin tức có 1 dòng link mà không có p thì đưa xuống tin tức liên quan giống hàm vừa viết ở trên
                const clone =el.cloneNode(true) as Element;
                clone.querySelectorAll('a').forEach((a)=>a.remove());
                const outside=(clone.textContent||'').replace(/[\s•·\-–—:|»>]+/g, '');

                if(!outside){
                    article.forEach((a)=>{
                        const href = a.getAttribute('href') || '';
                        const linkTitle = a.textContent?.trim() || a.getAttribute('title')?.trim() || '';
                        if (href && linkTitle.length >= 15) {
                            const route = toInterRoute(href);
                            if (!relatedMap.has(route)) {
                                relatedMap.set(route, {title: linkTitle, link: route, thumbnail: extractImage(el.querySelector('img')),
                                });
                            }
                        }
                    });
                    return;
                }

            }


            //đoạn văn bản thường
            const text = el.textContent?.trim()||'';
            if(text){
                blocks.push({type:'paragraph',html:el.innerHTML.trim()||''});
            }
        });

    }
    const related: RelatedArticle[] =Array.from(relatedMap.values());
    //các tin liên quan trong phần chi tiết tin tức
    const tags = Array.from(doc.querySelectorAll('.article__tag a, .tags a')).map((a)=>a.textContent?.trim()||'').filter(Boolean);

    return{title,category,categoryRoute,sapo,author,pubDate,blocks,tags,related}
}


