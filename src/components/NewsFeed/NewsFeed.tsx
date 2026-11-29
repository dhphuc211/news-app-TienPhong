import { useEffect, useMemo, useState } from 'react';
import { useNews } from '../../hooks/useNews';
import NewsCard from '../NewsCard/NewsCard';
import style from './NewsFeed.module.scss';
import type { NewsItem } from '../../api/rssService';

interface NewsFeedProps
{
    rssUrl: string;
    categoryName: string;
}

const maxElementPerPage = 12

const NewsFeed = ({rssUrl, categoryName }: NewsFeedProps) =>
{
    // gọi hook để lấy dữ liệu, đợi dữ liệu load lên, hiển thị lỗi nếu có
    const {news, loading, error} = useNews(rssUrl);


    const [currentPage, setCurrentPage] = useState<number>(1)
    const renderNews = useMemo(()=>
    {
        return news.slice(0, maxElementPerPage * currentPage)
    }, [news, currentPage])

    const loadMore = ()=>
    {
        setCurrentPage(prev => prev + 1)
    }



    if(loading)
    {
        return <div className={style.loading}>Đang tải tin tức {categoryName}...</div>;
    }

    if(error)
    {
        return <div className={style.error}>{error}</div>;
    }


    return(
        <>
            <section className={style.news_section}>

                <header>
                    <h2>{categoryName}</h2> <p>Mới nhất</p>
                </header>

                <div className={style.news_grid}>

                    {
                        renderNews.map((item, ) => (
                            <NewsCard key={item.title} link={item.link} description={item.description} published={item.pubDate} thumbnail={item.thumbnail} title={item.title}/>
                        ))
                    }
                </div>

                {
                    (news.length === renderNews.length) ?
                    <h3 className={style.end_content_inform}>Bạn đã xem hết tất cả bài viết!</h3> :
                    <button className={style.read_more} onClick={loadMore}>Xem thêm</button>
                }
            </section>
        </>
    )

}

/*



*/

export default NewsFeed;
