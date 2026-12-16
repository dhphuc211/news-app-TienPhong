
import { Link } from 'react-router-dom'
import scss from './NotFound.module.scss'


const NotFound = ()=>
{
    return (
        <main className={scss.main}>
            <h1>Không  <span>tìm thấy bài viết</span></h1>
            <p><span>Rất tiếc</span>, bài viết bạn đang tìm kiếm không tồn tại,
                đã bị xóa hoặc đường dẫn bị sai. Quay trở về trang trước đó hoặc trở về <Link to={'/'}>trang chủ</Link></p>
        </main>
    )
}

export default NotFound
