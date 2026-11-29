
import { useSelector } from 'react-redux'
import type { NewsItem } from '../../api/rssService'
import scss from './SearchResult.module.scss'
import NewsCard from '../../components/NewsCard/NewsCard'
import { useParams } from 'react-router-dom'
import { useMemo, useState } from 'react'

const maxElementPerPage = 12

const SearchResult = ()=>
{
    const news: NewsItem[] = useSelector(state => state.news.news)
    const isLoading: boolean = useSelector(state => state.news.isLoading)

    const { keyword = '' } = useParams()

    const filter_news = useMemo(()=>
    {
        return news.filter((item: NewsItem)=>
        {
            return item.title.toLowerCase().trim().includes(keyword) || item.description.toLowerCase().trim().includes(keyword)
        })
    }, [news, keyword])

    const [currentPage, setCurrentPage] = useState<number>(1)
    const renderNews = useMemo(()=>
    {
        return filter_news.slice(0, maxElementPerPage * currentPage)
    }, [filter_news, currentPage])

    const loadMore = ()=>
    {
        setCurrentPage(prev => prev + 1)
    }


    return (
        <>
            {
                isLoading ?
                <p>Đang tải dữ liệu...</p>:
                (
                    <main className={scss.site_body}>
                        <header>
                            <h2>Các bài viết liên quan đến: <span>"{keyword}"</span></h2>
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
                            <div className={scss.not_found_title}>Không tìm thấy bài viết</div>
                        }
                        {
                            (filter_news.length === renderNews.length) ?
                            <h3 className={scss.end_content_inform}>Bạn đã xem hết tất cả bài viết!</h3> :
                            <button className={scss.read_more} onClick={loadMore}>Xem thêm</button>
                        }
                    </main>
                )
            }
        </>
    )
}

export default SearchResult
