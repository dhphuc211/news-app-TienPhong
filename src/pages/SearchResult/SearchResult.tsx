
import { useSelector } from 'react-redux'
import type { NewsItem } from '../../api/rssService'
import scss from './SearchResult.module.scss'
import NewsCard from '../../components/NewsCard/NewsCard'
import { useParams } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { normalizeText } from '../../utils/text'
import NotFound from '../../components/NotFound/NotFound'
import Loading from '../../components/Loading/Loading'

const maxElementPerPage = 12

export default function SearchResult  ()
{

    const news: NewsItem[] = useSelector(state => state.news.news)
    const isLoading: boolean = useSelector(state => state.news.isLoading)

    const { keyword = '' } = useParams()

    const filter_news = useMemo(()=>
    {
        const key = normalizeText(keyword.trim())
        return news.filter((item: NewsItem)=>
        {
            return normalizeText(item.title).includes(key) || normalizeText(item.description).includes(key)
        })
    }, [news, keyword])

    const [sortType, setSortType] = useState<string>('default')
    const sorted_news = useMemo(()=>
    {
        if(sortType === 'default') return filter_news
        const time = (item: NewsItem)=> new Date(item.pubDate).getTime() || 0
        return [...filter_news].sort((a, b)=> sortType === 'newest' ? time(b) - time(a) : time(a) - time(b))
    }, [filter_news, sortType])

    const [currentPage, setCurrentPage] = useState<number>(1)
    const renderNews = useMemo(()=>
    {
        return sorted_news.slice(0, maxElementPerPage * currentPage)
    }, [sorted_news, currentPage])

    const loadMore = ()=>
    {
        setCurrentPage(prev => prev + 1)
    }


    return (
        <>
            {
                isLoading ?
                <Loading/>:
                (
                    <main className={scss.site_body}>
                        <header>
                            <h2>Các bài viết liên quan đến: <span>"{keyword}"</span></h2>
                            <select value={sortType} onChange={(e)=>setSortType(e.target.value)} style={{marginLeft: 'auto', padding: '4px 8px'}}>
                                <option value="default">Sắp xếp: Mặc định</option>
                                <option value="newest">Mới nhất</option>
                                <option value="oldest">Cũ nhất</option>
                            </select>
                        </header>
                        {
                            renderNews.length > 0 ?
                            <div className={scss.news_grid}>
                                {
                                    renderNews.map((item, ) => (
                                        <NewsCard key={item.link} link={item.link} description={item.description} published={item.pubDate} thumbnail={item.thumbnail} title={item.title}/>
                                    ))
                                }
                            </div> :
                            // <div className={scss.not_found_title}>Không tìm thấy bài viết</div>
                            <NotFound/>
                        }
                        {
                            renderNews.length > 0 &&
                            (
                                (filter_news.length === renderNews.length) ?
                                <h3 className={scss.end_content_inform}>Bạn đã xem hết tất cả bài viết!</h3> :
                                <button className={scss.read_more} onClick={loadMore}>Xem thêm</button>
                            )
                        }
                    </main>
                )
            }
        </>
    )
}


