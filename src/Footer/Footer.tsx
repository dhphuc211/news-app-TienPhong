import scss from './Footer.module.scss'
import {useNavigate} from "react-router-dom";
import {FOOTER_COLUMNS,FOOTER_SOCIAL} from "./FooterData.ts";


const Footer = ()=>
{
    const navigate = useNavigate();
    const handleNavigate = (route?:string) => {
        if(!route){
            return;
        }
        navigate(route);
        window.scrollTo({top:0,behavior:"smooth"});
    }
    return (
        <footer className={scss.footer}>
            <div className={scss.footer_header} onClick={()=>handleNavigate('/')}>
                <div className={scss.img_container} >
                    <img src="../../public/assets/imgs/tienphong_logo.webp" alt="TienPhong" loading='lazy'/>
                </div>
                <h3>cơ quan trung ương của đoàn tncs Hồ Chí Minh</h3>
            </div>
            <div className={scss.footer_body1}>
                {FOOTER_COLUMNS.map((col,index) => (
                    <div key={index} className={scss.box}>
                        <h4 className={col.header?.route ?scss.clickable:''} onClick={()=>handleNavigate(col.header?.route)}>
                            {col.header?.title||''}
                        </h4>
                        <ul>
                            {col.subCategory.map((item)=>(
                                <li key={item.route} className={item.route?scss.clickable:''} onClick={()=>handleNavigate(item.route)}>
                                    {item.title}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <div className={scss.footer_body2}>
                <div className={scss.box2}>
                    <h4>tòa soạn</h4>
                    <ul>
                        <li><i className="fa-solid fa-location-dot"></i> D29, Phạm Văn Bạch, P.Cầu Giấy, Hà Nội</li>
                        <li className={scss.phone}><i className="fa-solid fa-phone"></i> 024.39431250</li>
                    </ul>
                </div>  
                <div className={scss.box2}>
                    <h4>liên hệ quảng cáo</h4>
                    <ul>
                        <li className={scss.phone}><i className="fa-solid fa-phone"></i> 0909.55.99.88 (Zalo)</li>
                        <li><i className="fa-solid fa-envelope"></i> booking@baotienphong.com.vn</li>
                    </ul>
                </div>  
                <div className={scss.box2}>
                    <h4>đặt mua báo in</h4>
                    <ul>
                        <li className={scss.phone}><i className="fa-solid fa-phone"></i> 0903.444.897</li>
                    </ul>
                </div>  
                <div className={scss.box2}>
                    <h4>theo dõi báo tiền phong trên</h4>
                    <ul className={scss.socials}>
                        {FOOTER_SOCIAL.map((social) => (
                            <li key={social.title} title={social.title} className={social.route ? scss.clickable : ''} onClick={() => handleNavigate(social.route)}>
                                {social.url ? (<a href={social.url} target="_blank" rel="noopener noreferrer">
                                        <i className={social.iconClass}></i>
                                </a>):(<i className={social.iconClass}></i>)}
                            </li>
                        ))}

                    </ul>
                </div>  
                <div className={`${scss.box2} ${scss.last}`}>
                    <h4>Chính sách bảo mật</h4>
                    <ul>
                        
                    </ul>
                </div>  
            </div>
            <div className={scss.footer_footer}>
                <div className={scss.box3}>
                    <ul>
                        <li>Cơ quan chủ quản: <strong>Trung ương Đoàn TNCS Hồ Chí Minh</strong></li>
                        <li>Tổng Biên tập: <strong>PHÙNG CÔNG SƯỞNG</strong></li>
                        <li className={`${scss.button}`} onClick={()=>handleNavigate('/ban-doc')}><i className="fa-solid fa-paper-plane"></i>bạn đọc làm báo</li>
                    </ul>
                </div>
                <div className={`${scss.box3} ${scss.info}`}>
                    <ul>
                        <li>Giấy phép số <strong>76/GP-BTTTT</strong>, cấp ngày <strong>26/02/2020.</strong></li>
                        <li>© Bản quyền thuộc báo <strong>Tiền Phong</strong></li>
                        <li>Cấm sao chép dưới mọi hình thức nếu không có sự chấp thuận bằng văn bản</li>
                        <li>Thiết kế và phát triển bởi <strong>Hemera Media</strong></li>
                    </ul>
                </div>
            </div>
            
        </footer>
    )
}

export default Footer