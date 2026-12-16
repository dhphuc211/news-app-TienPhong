
import {useEffect,useState} from 'react';
import {fetchArticleDetail,toInterRoute,type ArticleDetailData} from '../../api/articleService'
import {Link,useParams} from 'react-router-dom';
import scss from './ArticleDetail.module.scss';
import Loading from '../../components/Loading/Loading';
import NotFound from '../../components/NotFound/NotFound';

export default function ArticleDetail () {
    const {slug=''}=useParams();
    const [article,setArticle]=useState<ArticleDetailData |null>(null);
    const [loading,setLoading]=useState<boolean>(true);
    const [error,setError]=useState<string>('');

    useEffect(()=>{
        if(!slug){
            return;
        }

        const fetch = ()=>
        {
            setLoading(true);
            setError('');
            window.scrollTo({top:0, behavior: 'smooth'});
            // fetch data ra
            fetchArticleDetail(slug).then((data)=>setArticle(data))
                .catch((error)=>setError(error.message||'Không thể tải bài viết'))
                .finally(()=>setLoading(false));
        }

        fetch()

    },[slug]);
    //loading và error dể thông báo trực tiếp
    if(loading) {
        return <Loading/>;
    }
    if(error||!article){
        return <NotFound/>
    }
    return(
        /*trong phần dùng api-rss để fetch dữ liệu về thì có bao nhiêu scss bấy nhiêu
        * thanh điều hướng
        * tiêu đề, tác giả, ngày đăng, sapo
        * nội dung bài báo
        * tin tức liên quan
        * */
        <article className={scss.article_detail}>
            <div className={scss.breadcrumb}>
                <Link to="/"><i className="fa-solid fa-house"></i> Trang chủ</Link>
                <span> / </span>
                <Link to={article.categoryRoute}>{article.category}</Link>
            </div>

            <h1 className={scss.title}>{article.title}</h1>
            <div className={scss.meta}>
                {article.author &&<span className={scss.author}>{article.author}</span>}
                {article.pubDate&&<time>{article.pubDate}</time>}
            </div>

            {article.sapo&&<p className={scss.sapo}>{article.sapo}</p>}
            {/* Nội dung chính của tin tức chi tiết*/}
            <div className={scss.body}>
                {
                    article.blocks.map((block,index)=>
                    {
                        if(block.type === 'paragraph')
                        {

                            // console.log(block)
                            const parser = new DOMParser()
                            const doc = parser.parseFromString(block.html, 'text/html')
                            const tagName = doc.body.firstElementChild?.tagName.toLowerCase()

                            doc.querySelectorAll('img').forEach(img =>
                            {
                                const data_src = img.getAttribute('data-src')
                                if(data_src)
                                {
                                    img.setAttribute('src', data_src)
                                }

                                img.removeAttribute('data-src')
                                img.removeAttribute('data-srcset')

                                img.setAttribute('loading', 'lazy')

                            })
                            const as = doc.querySelectorAll('a')

                            as.forEach(a=>
                            {
                                const href = a.getAttribute('href')||'';

                                if(href && !href.startsWith('#'))
                                {
                                    a.setAttribute('href', toInterRoute(href));
                                }
                            })
                            // console.log(href)

                            const html = doc.body.innerHTML;

                            return tagName === 'p' ? <p key={index} dangerouslySetInnerHTML={{ __html: block.html }}></p> : <article key={index} dangerouslySetInnerHTML={{ __html: html }}></article>
                        }
                        if(block.type === 'heading')
                        {
                            return block.level=='h2'?<h2 key={index}>{block.text}</h2>:<h3 key={index}>{block.text}</h3>;
                        }
                        if(block.type === 'image')
                        {
                            return (<figure key={index}>
                                    <img src={block.src} alt={block.caption|| article.title} loading="lazy"></img>
                                    {block.caption &&<figcaption>{block.caption}</figcaption>}
                                </figure>);
                        }
                        if(block.type === 'quote')
                        {
                            return <blockquote key={index}>{block.text}</blockquote>
                        }
                        if(block.type === 'list')
                        {
                            return (
                                <ul key={index}>
                                    {
                                        block.items.map((item,i)=>(
                                            <li key={i}>{item}</li>
                                        ))
                                    }
                                </ul>
                            )
                        }
                        if(block.type === 'video')
                        {
                            return(
                                <div key={index} className={scss.video}>
                                    <iframe src={block.src} title={`video-${index}`} allowFullScreen></iframe>
                                </div>
                            );
                        }


                        return null;

                    })
                }
            </div>

            {article.tags.length>0&&(
                <div className={scss.tags}>
                    <strong>Từ khóa: </strong>
                    {
                        article.tags.map((tag)=>(
                            <Link key={tag} to={`/search-news/${encodeURIComponent(tag)}`}>{tag}</Link>
                        ))
                    }
                    </div>
            )}
            {/*tin tức liên quan*/}
            {article.related.length>0&& (
                <div className={scss.related}>
                    <h3>Tin tức liên quan</h3>
                    <div className={scss.related_list}>
                        {article.related.map((item)=>(
                            <Link key={item.link} to={toInterRoute(item.link)} className={scss.related_item}>
                                {item.thumbnail&& <img src={item.thumbnail} alt={item.title} loading='lazy'/>}
                                <h4>{item.title}</h4>
                            </Link>
                        ))}
                    </div>

                </div>
            )}

        </article>
    )

}
