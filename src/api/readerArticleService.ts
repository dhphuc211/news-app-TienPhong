
import type {ArticleDetailData,ArticleBlock} from '../api/articleService';

/*tính năng bạn đọc làm báo để người dùng có thể làm báo nếu muốn
* khi vào chức năng thì có các bài đã được viết mẫu
* có thể thực hiện chỉnh sửa bài báo nếu muốn
* và thực hiện xóa bài báo nếu thấy chúng không còn phù hợp*/

const STOGARE = 'reader_articles';
export interface EditHistory{
    editName: string;
    editAt:string;
    note: string;
}

export interface ReaderArticle extends ArticleDetailData{
    slug: string;
    categorySlug: string;
    fullName: string;
    email: string;
    phone: string;
    socialLink?:string;
    thumbnail:string;
    rawContent: string;//giữ nguyên đưa vào textarea khi sửa
    editHistory:EditHistory[];

}
//dữ liệu bài viết mẫu
const SAMPLE_RAW_1 = `Những năm gần đây, không gian học tập nhóm tại các khu đô thị đại học ngày càng sôi động khi sinh viên ưu tiên những mô hình vừa tiết kiệm chi phí vừa tạo động lực tự học.
## Tự tổ chức nhóm học thay vì học một mình
Thay vì chỉ ôn thi nước rút vào cuối kỳ, nhiều nhóm sinh viên duy trì lịch trao đổi tài liệu 3 buổi mỗi tuần, chia nhỏ từng chuyên đề để giải bài tập và phản biện chéo.
## Góc nhìn từ người trong cuộc
Việc cùng nhau biên tập lại ghi chú sau mỗi buổi học giúp kiến thức được hệ thống hóa rõ ràng hơn, đồng thời rèn kỹ năng làm việc nhóm trước khi đi thực tập.`;

const SAMPLE_RAW_2 = `Nhiều tuyến đường quanh khu vực trường học vào giờ tan tầm thường xuyên rơi vào tình trạng ùn ứ cục bộ do xe dừng đỗ tràn xuống lòng đường.
## Đề xuất phân luồng theo khung giờ cao điểm
Bạn đọc kiến nghị bố trí thêm biển báo cấm dừng đỗ trong khung giờ từ 16h30 đến 18h00 và kẻ vạch khu vực chờ riêng cho phụ huynh, sinh viên.`;
export const buildArticle =(rawContent:string, thumbnail:string,title:string):ArticleBlock[]=>{
    //chuyển nội dung văn bản thành mảng
    const blocks:ArticleBlock[]=[];
    const paragraph = rawContent.split('\n').map((line)=>line.trim()).filter(Boolean);

    if(thumbnail.trim()){
        blocks.push({type:'image', src:thumbnail.trim(),caption:title.trim()});
    }
    paragraph.forEach((p)=>{
        if(p.startsWith('## ')){
            //chuyển về tiêu đề h2
            blocks.push({type:'heading', level: 'h2',text:p.replace(/^##\s+/, '')});
        }else{
            blocks.push({type:'paragraph',html:p});
        }
    });
    return blocks;

}

const SAMPLE_ARTICLES: ReaderArticle[] = [{
        slug: 'ban-doc-mau-1.tpo',
        title: 'Sinh viên làng đại học lập nhóm tự học cộng đồng, chia sẻ tài liệu miễn phí',
        category: 'Giới trẻ',
        categorySlug: 'gioi-tre',
        categoryRoute: '/gioi-tre',
        sapo: 'Từ những buổi trao đổi nhỏ tại thư viện, mô hình nhóm học cùng biên tập tài liệu đang thu hút đông đảo sinh viên tham gia mỗi tuần.',
        author: 'Hoàng Phúc (Bạn đọc gửi bài)',
        fullName: 'Dương Hoàng Phúc',
        email: 'phucduong.reader@gmail.com',
        phone: '0901234567',
        socialLink: '',
        pubDate: '21/01/2026',
        thumbnail: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900&q=80',
        rawContent: SAMPLE_RAW_1,
        blocks: buildArticle(SAMPLE_RAW_1, 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900&q=80', 'Sinh viên làng đại học lập nhóm tự học cộng đồng, chia sẻ tài liệu miễn phí'),
        tags: ['Sinh viên', 'Giáo dục', 'Bạn đọc làm báo'],
        related: [],
        editHistory: [{editName: 'Hoàng Nam',
                editAt: '10:30 16/12/2026',
                note: 'Bổ sung thêm phần góc nhìn từ người trong cuộc và chuẩn hóa tiêu đề phụ',},
        ],},
    {
        slug: 'ban-doc-mau-2.tpo',
        title: 'Cần giải pháp phân luồng giờ tan tầm trước cổng các trường đại học',
        category: 'Bạn đọc',
        categorySlug: 'ban-doc',
        categoryRoute: '/ban-doc',
        sapo: 'Tình trạng xe dừng đỗ tự phát vào cuối buổi chiều khiến nhiều tuyến đường kết nối khu đại học thường xuyên ùn tắc kéo dài.',
        author: 'Đinh Quốc Bảo (Bạn đọc gửi bài)',
        fullName: 'Đinh Quốc Bảo',
        email: 'quocbao.bd@gmail.com',
        phone: '0912345678',
        socialLink: '',
        pubDate: '14/12/2026',
        thumbnail: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=900&q=80',
        rawContent: SAMPLE_RAW_2,
        blocks: buildArticle(SAMPLE_RAW_2, 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=900&q=80', 'Cần giải pháp phân luồng giờ tan tầm trước cổng các trường học'),
        tags: ['Giao thông', 'Bạn đọc'],
        related: [],
        editHistory: [],
    },
];

export const getReaderArticle = ():ReaderArticle[]=>{
    try{
        const raw =localStorage.getItem(STOGARE);
        if(raw===null){//chỉ đưa bài mẫu khi chưa có bài nào được viết
            localStorage.setItem(STOGARE,JSON.stringify(SAMPLE_ARTICLES));
            return SAMPLE_ARTICLES;
        }
        return JSON.parse(raw);
    }catch{
        return SAMPLE_ARTICLES;
    }
}
export const getReaderArticleBySlug=(slug:string):ReaderArticle|undefined=>{
    const clean = slug.replace(/^\/+/, '');
    return getReaderArticle().find((item)=>item.slug === clean);
}
export const createReaderArticle=(input:{
    fullName: string;
    email: string;
    phone: string;
    penName: string;
    socialLink?: string;
    categorySlug: string;
    categoryName: string;
    title: string;
    sapo: string;
    thumbnail: string;
    rawContent: string;
    tags: string[];
}):ReaderArticle=>{
    const now = new Date().toLocaleString('vi-VN');
    const displayAuthor =input.penName.trim()||input.fullName.trim();
    const newArticle:ReaderArticle = {
        slug: `ban-doc-${Date.now()}.tpo`,
        title: input.title.trim(),
        category: input.categoryName,
        categorySlug: input.categorySlug,
        categoryRoute: `/${input.categorySlug}`,
        sapo: input.sapo.trim(),
        author: `${displayAuthor} (Bạn đọc gửi bài)`,
        fullName: input.fullName.trim(),
        email: input.email.trim(),
        phone: input.phone.trim(),
        socialLink: input.socialLink?.trim() || '',
        pubDate: now,
        thumbnail: input.thumbnail.trim(),
        rawContent: input.rawContent,
        blocks: buildArticle(input.rawContent, input.thumbnail, input.title),
        tags: input.tags,
        related: [],
        editHistory: [],
    };
    const updated =[newArticle,...getReaderArticle()];
    localStorage.setItem(STOGARE,JSON.stringify(updated));
    return newArticle;

}
export const deleteReaderArticle=(slug:string):void=>{
    const filtered=getReaderArticle().filter((item)=>item.slug!==slug);
    localStorage.setItem(STOGARE,JSON.stringify(filtered));

}
export const updateReaderArticle=(
    slug:string,
    input:{
        categorySlug: string;
        categoryName: string;
        title: string;
        sapo: string;
        thumbnail: string;
        rawContent: string;
        tags: string[];
    },
    editName:string,
    note:string):ReaderArticle|null=>{
    const list = getReaderArticle();
    const index = list.findIndex((item)=>item.slug === slug);
    if(index===-1){
        return null;
    }
    const now = new Date().toLocaleString('vi-VN');
    const newEntry:EditHistory = {
        editName: editName.trim() || 'Bạn đọc ẩn danh',
        editAt: now,
        note: note.trim() || 'Chỉnh sửa nội dung bài viết'
    };
    const updatedItem:ReaderArticle={
        ...list[index],
        title: input.title.trim(),
        category: input.categoryName,
        categorySlug: input.categorySlug,
        categoryRoute: `/${input.categorySlug}`,
        sapo: input.sapo.trim(),
        pubDate: `Cập nhật: ${now}`,
        thumbnail: input.thumbnail.trim(),
        rawContent: input.rawContent,
        blocks: buildArticle(input.rawContent, input.thumbnail, input.title),
        tags: input.tags,
        editHistory: [newEntry, ...list[index].editHistory],
    };
    list[index] =updatedItem;
    localStorage.setItem(STOGARE,JSON.stringify(list));
    return updatedItem;

}

