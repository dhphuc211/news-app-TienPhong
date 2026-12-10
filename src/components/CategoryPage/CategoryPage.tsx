import { useState } from 'react'
import { Link } from 'react-router-dom'
import style from './CategoryPage.module.scss'
import { useNews } from '../../hooks/useNews'
import { FEEDS, RSS_BASE } from '../../api/feeds'
import { addViewed } from '../../utils/history'
import {toInterRoute} from "../../api/articleService";

const STEP = 18




export default function CategoryPage  ({ slug }: { slug: string })
{
    const feed = FEEDS[slug]
    const rssUrl = feed ? RSS_BASE + feed.file : ''

    const { news, loading, error } = useNews(rssUrl)
    const [visibleCount, setVisibleCount] = useState(STEP)

    if (!feed)
    {
        return <p>Không tìm thấy chuyên mục này.</p>
    }

    const shown = news.slice(0, visibleCount)
    const hasMore = visibleCount < news.length

    return (
        <section className={style.category_page}>
            <div className={style.site_body}>
                <div className={style.page_head}>
                    <h1>{feed.title}</h1>
                    <Link to={'/' + slug} className={style.badge}>Mới nhất</Link>
                </div>

                {loading && <p className={style.status}>Đang tải tin {feed.title}...</p>}
                {error && <p className={style.status}>{error}</p>}

                <ul className={style.list}>
                    {shown.map((item) =>
                    {
                        const time = item.pubDate ? new Date(item.pubDate).toLocaleString('vi-VN') : '';
                        const targetRoute = toInterRoute(item.link); //chuyển sang /bai-viet/...

                        return (
                            <li key={targetRoute} className={style.item}>
                                <Link to={targetRoute}  className={style.thumb} onClick={() => addViewed({ link: targetRoute, thumbnail: item.thumbnail, title: item.title, published: item.pubDate, description: item.description })}>
                                    {item.thumbnail && <img src={item.thumbnail} alt={item.title} loading="lazy" />}
                                </Link>
                                <div className={style.info}>
                                    {time && <span className={style.time}>{time}</span>}
                                    <h2>
                                        <Link to={targetRoute}  onClick={() => addViewed({ link: targetRoute, thumbnail: item.thumbnail, title: item.title, published: item.pubDate, description: item.description })}>
                                            {item.title}
                                        </Link>
                                    </h2>
                                    <p>{item.description}</p>
                                </div>
                            </li>
                        )
                    })}
                </ul>

                {hasMore && (
                    <button type="button" className={style.more} onClick={() => setVisibleCount(visibleCount + STEP)}>
                        Xem thêm
                    </button>
                )}
            </div>
        </section>
    )
}


