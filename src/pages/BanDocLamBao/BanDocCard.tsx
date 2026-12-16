import { Link } from 'react-router-dom'
import { toInterRoute } from '../../api/articleService'
import scss from './BanDocLamBao.module.scss'
import type { ReaderArticle } from '../../api/readerArticleService'


interface BanDocCardProps
{
    item: ReaderArticle,
    onEdit: (item: ReaderArticle)=>void,
    onDelete: (slug: string)=>void
}


const BanDocCard = ({item, onEdit, onDelete}: BanDocCardProps)=>
{

    return  (
        <article key={item.slug} className={scss.article_card}>
            {item.thumbnail&&(
                <Link to={toInterRoute(item.slug)} className={scss.thumb}>
                    <div className={scss.img_container}>
                        <span className={scss.cat_badge}>{item.category}</span>
                        <img src={item.thumbnail} alt={item.title}></img>
                    </div>
                </Link>
            )}
            <div className={scss.card_body}>
                <h3><Link to={toInterRoute(item.slug)} title={item.title}>{item.title}</Link></h3>
                <p className={scss.sapo_preview}>{item.sapo}</p>
                <div className={scss.meta}>
                    <span title={item.author}><i className="fa-solid fa-user"></i>: <strong>{item.author}</strong></span>
                    <span><i className="fa-solid fa-calendar-days"></i>: {item.pubDate}</span>
                </div>
                {item.editHistory.length>0&&(
                    <div className={scss.edit_history}>
                        <span><i className="fa-solid fa-clock"></i> Lịch sử cùng sửa</span>
                        <ul>
                            {item.editHistory.map((log, i)=>(
                                <li key={i}><strong>{log.editName}</strong> ({log.editAt}): {log.note}</li>
                            ))}
                        </ul>
                    </div>
                )}
                <div className={scss.actions}>
                    <Link to={toInterRoute(item.slug)} className={scss.btn_view}><i className="fa-brands fa-readme"></i> Đọc bài báo</Link>
                    <div>
                        <button title="Cùng sửa bài" type="button" className={scss.btn_edit} onClick={()=>onEdit(item)}><i className="fa-solid fa-pen-to-square"></i></button>
                        <button title='Xóa' type="button" className={scss.btn_delete} onClick={()=>onDelete(item.slug)}><i className="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            </div>

        </article>
    )
}

export default BanDocCard
