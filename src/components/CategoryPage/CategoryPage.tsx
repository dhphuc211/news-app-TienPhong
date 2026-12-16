import { useState } from 'react'
import { Link } from 'react-router-dom'
import style from './CategoryPage.module.scss'
import { useNews } from '../../hooks/useNews'
import { FEEDS, RSS_BASE } from '../../api/feeds'
import CategoryCard from './CategoryCard/CategoryCard'
import LightError from '../../Error/LightError'
import Loading from '../Loading/Loading'

const STEP = 18

export default function CategoryPage  ({ slug }: { slug: string })
{
    const feed = FEEDS[slug]
    const rssUrl = feed ? RSS_BASE + feed.file : ''

    const { news, loading, error } = useNews(rssUrl)
    const [visibleCount, setVisibleCount] = useState(STEP)

    if (!feed)
    {
        return <LightError/>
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

                { loading && <Loading/> }
                { error && <LightError/> }

                <ul className={style.list}>
                    {
                        shown.map((item) =>
                        {
                            return (
                                <CategoryCard item={item}/>
                            )
                        })
                    }
                </ul>

                {
                    hasMore ?
                    (
                        <button type="button" className={style.more} onClick={() => setVisibleCount(visibleCount + STEP)}>
                            Xem thêm
                        </button>
                    )
                    :
                    <h3 className={style.end_content_inform} onClick={()=>window.location.href='#'}>Bạn đã xem hết tất cả bài viết!</h3>
                }
            </div>

        </section>
    )
}


