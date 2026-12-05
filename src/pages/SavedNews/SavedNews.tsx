
import { useEffect, useState } from 'react'
import NewsCard, { type NewsCardType } from '../../components/NewsCard/NewsCard'
import scss from './SavedNews.module.scss'

const SavedNews = ()=>
{



    const [listNews, setListNews] = useState<NewsCardType[]>(()=>
    {
        const data = localStorage.getItem("saved_newss")
        return data ? JSON.parse(data) : []
    })

    useEffect(()=>
    {
        const updateListNews = ()=>
        {
            const data = localStorage.getItem("saved_newss")
            setListNews(data ? JSON.parse(data) : [])
        }

        window.addEventListener('news-changed', updateListNews)

        return ()=>
        {
            window.removeEventListener('news-changed', updateListNews)
        }

    }, [])




    return (
        <main className={scss.site_body}>
            <header>
                <h2>Các bài viết đã lưu - số lượng ({listNews.length}) </h2>
            </header>
            {
                listNews.length > 0 ?
                <div className={scss.news_grid}>
                    {
                        listNews.map((item, ) => (
                            <NewsCard key={item.link} link={item.link} description={item.description} published={item.published} thumbnail={item.thumbnail} title={item.title}/>
                        ))
                    }
                </div> :
                <div className={scss.not_found_title}>Bạn chưa lưu bài viết nào!</div>
            }

        </main>
    )
}

export default SavedNews
