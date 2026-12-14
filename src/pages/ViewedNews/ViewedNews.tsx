import { useState } from 'react'
import NewsCard from '../../components/NewsCard/NewsCard'
import scss from '../SavedNews/SavedNews.module.scss'
import { clearViewed, getViewed } from '../../utils/history'

const ViewedNews = ()=>
{
    const [listNews, setListNews] = useState(getViewed)

    return (
        <main className={scss.site_body}>
            <header>
                <h2>Các bài viết đã xem - số lượng ({listNews.length}) </h2>
                {
                    listNews.length > 0 &&
                    <button type="button" style={{
                        marginLeft: 'auto',
                        cursor: 'pointer',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        fontSize: '11px',
                        outline: 'none',
                        border: '1px solid #9CA3AF',

                    }} onClick={()=>
                    {
                        clearViewed()
                        setListNews([])
                    }}>Xóa lịch sử</button>
                }
            </header>
            {
                listNews.length > 0 ?
                <div className={scss.news_grid}>
                    {
                        listNews.map((item) => (
                            <NewsCard key={item.link} link={item.link} description={item.description} published={item.published} thumbnail={item.thumbnail} title={item.title}/>
                        ))
                    }
                </div> :
                <div className={scss.not_found_title}>Bạn chưa xem bài viết nào!</div>
            }
        </main>
    )
}

export default ViewedNews
