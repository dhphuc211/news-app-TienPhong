import { useState } from 'react'
import scss from './NewsCard.module.scss'
import { addViewed } from '../../utils/history'

export type NewsCardType = {
    link: string,
    thumbnail: string,
    title: string,
    published: string,
    description: string,
}

const getSavedNewss = (): NewsCardType[]=>
{
    try
    {
        const data = localStorage.getItem("saved_newss")
        return data ? JSON.parse(data) : []
    }catch
    {
        return []
    }
}


const NewsCard = (props: NewsCardType)=>
{
    const getData = (): NewsCardType => ({
        link: props.link,
        thumbnail: props.thumbnail,
        title: props.title,
        published: props.published,
        description: props.description
    })



    const [isSaved, setIsSaved] = useState<boolean>(()=>
    {
        const current_list = getSavedNewss()
        return current_list.some((item)=> item.link === props.link) && (localStorage.getItem("isLogin") === "true")
    })

    const toggleSavedNews = ()=>
    {
        const news_list = getSavedNewss()

        const exist = news_list.some((item)=> item.link === props.link)

        let update_list: NewsCardType[];

        if(exist)
        {
            update_list = news_list.filter((item)=> item.link !== props.link)
            setIsSaved(false)
        }else
        {
            update_list = [getData(), ...news_list]
            setIsSaved(true)
        }

        localStorage.setItem("saved_newss", JSON.stringify(update_list))
        window.dispatchEvent(new Event("news-changed"))
    }


    return (
        <article className={scss.card} onClick={()=>
        {
            addViewed(getData())
            window.location.href = props.link
        }}>

            <div className={scss.img_container}>
                <img src={props.thumbnail} alt={props.title} loading='lazy'/>
            </div>

            <div className={scss.sub_title}>
                <button onClick={(e)=>
                    {
                        e.stopPropagation()
                        const isLogin = localStorage.getItem("isLogin") === "true"
                        if(!isLogin)
                        {
                            alert("Đăng nhập để có thể lưu bài viết!")
                            return;
                        }
                        else toggleSavedNews()

                    }}>
                    <i className="fa-solid fa-bookmark" style={{color: isSaved ? "#F59E0B" : "#949494"}}></i>
                </button>
                <p>{(new Date(props.published).toLocaleDateString("vi-VN"))}</p>
            </div>

            <div className={scss.content}>
                <h3>
                    <a href={props.link}>{props.title}</a>
                </h3>
                <p>{props.description}</p>
            </div>
            <a className={scss.read_more} href={props.link}>Đọc thêm</a>
        </article>
    )
}

export default NewsCard
