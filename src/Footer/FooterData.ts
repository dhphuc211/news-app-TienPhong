export interface FooterItem{
    title: string;
    route?: string;
}
export interface FooterColumn{
    header?: FooterItem;
    subCategory?: FooterItem[];
}
export interface SocialItem {
    title: string;
    iconClass: string;
    url?: string;
    route?: string;
}
export const FOOTER_COLUMNS: FooterColumn[] = [
    {
        header:{title:'Video', route:'/video'},
        subCategory:[
            {title:'Xã hội',route:'/xa-hoi'},
            {title:'Xe',route:'/xe'},
            {title:'Nhịp sống thủ đô',route:'/nhip-song-thu-do'}
        ]
    },
    {
        header:{title:'Nhật báo',route:'/nhat-bao'},
        subCategory:[
            {title:'Kinh tế', route:'/kinh-te'},
            {title:'Văn hóa',route:'/van-hoa'},
            {title:'Nhịp sống phương nam', route:'/nhip-song-phuong-nam'}
        ]
    },
    {
        header: { title: 'Ảnh' },//không có rss cho phần này
        subCategory: [
            { title: 'Địa ốc', route: '/dia-oc' },
            { title: 'Giải trí', route: '/giai-tri' },
        ],
    },
    {
        header: { title: 'Vodcast' },
        subCategory: [
            { title: 'Sóng xanh', route: '/song-xanh' },
            { title: 'Giáo dục', route: '/giao-duc' },
        ],
    },
    {
        header: { title: 'Longform' },
        subCategory: [
            { title: 'Sức khỏe', route: '/suc-khoe' },
            { title: 'Khoa học', route: '/khoa-hoc' },
        ],
    },
    {
        header: { title: 'infographics' },
        subCategory: [
            { title: 'Giới trẻ', route: '/gioi-tre' },
            { title: 'Hoa hậu', route: '/hoa-hau' },
        ],
    },
    {
        subCategory: [
            { title: 'Pháp luật', route: '/phap-luat' },
            { title: 'Bạn đọc', route: '/ban-doc' },
        ],
    },
    {
        subCategory: [
            { title: 'Thể thao', route: '/the-thao' },
            { title: 'Hàng không - du lịch', route: '/hang-khong-du-lich' },
        ],
    },
    {
        subCategory: [
            { title: 'Người lính', route: '/nguoi-linh' },
            { title: 'Thế giới', route: '/the-gioi' },
        ],
    },
];
export const FOOTER_SOCIAL: SocialItem[] = [
    {title: 'Facabook',
        iconClass: 'fa-brands fa-facebook',
        url: 'https://www.facebook.com/www.tienphong.vn/'},
    {title:'Youtube',
        iconClass:'fa-brands fa-youtube',
        url:'https://www.youtube.com/@baotienphong'},
    {title:'TikTok',
        iconClass:'fa-brands fa-tiktok',
        url:'https://www.tiktok.com/@baotienphong.vn'},
    {
        title: 'Nhật báo',
        iconClass: 'fa-solid fa-newspaper',
        route: '/nhat-bao',
    },
];
