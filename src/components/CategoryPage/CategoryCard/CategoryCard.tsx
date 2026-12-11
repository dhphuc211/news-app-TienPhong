import { Link } from 'react-router-dom'
import { addViewed } from '../../../utils/history'
import style from '../CategoryPage.module.scss'
import type { NewsItem } from '../../../api/rssService';
import { toInterRoute } from '../../../api/articleService';
import { useState } from 'react';
import type { NewsCardType } from '../../NewsCard/NewsCard';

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



const CategoryCard = ({item}: {item: NewsItem})=>
{

    const time: string = item.pubDate ? new Date(item.pubDate).toLocaleTimeString('vi-VN', {hour: '2-digit', minute: '2-digit'}) + " • "+ new Date(item.pubDate).toLocaleDateString('vi-VN') : '';
    const targetRoute: string = toInterRoute(item.link); //chuyển sang /bai-viet/...

    const getData = (): NewsCardType => ({
        link: targetRoute,
        thumbnail: item.thumbnail,
        title: item.title,
        published: item.pubDate,
        description: item.description
    })

    const [isSaved, setIsSaved] = useState<boolean>(()=>
    {
        const current_list = getSavedNewss()
        return current_list.some((item)=> toInterRoute(item.link) === targetRoute) && (localStorage.getItem("isLogin") === "true")
    })

    const toggleSavedNews = ()=>
    {
        const news_list = getSavedNewss()

        const exist = news_list.some((item)=> toInterRoute(item.link) === targetRoute)

        let update_list: NewsCardType[];

        if(exist)
        {
            update_list = news_list.filter((item)=> toInterRoute(item.link) !== targetRoute)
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
        <li key={targetRoute} className={style.item}>
            <Link to={targetRoute}  className={style.thumb} onClick={() => addViewed({ link: targetRoute, thumbnail: item.thumbnail, title: item.title, published: item.pubDate, description: item.description })}>
                {item.thumbnail && <img src={item.thumbnail} alt={item.title} loading="lazy" />}
            </Link>
            <div className={style.info}>

                <div className={style.info_top}>
                    <h3>
                        <Link to={targetRoute}  onClick={() => addViewed({ link: targetRoute, thumbnail: item.thumbnail, title: item.title, published: item.pubDate, description: item.description })}>
                            {item.title}
                        </Link>
                    </h3>
                    <p>{item.description}</p>
                </div>

                <div className={style.info_bottom}>
                    <span className={style.time}>{time}</span>
                    <div className={style.actions}>
                        <Link className={style.read_more} to={targetRoute}>Đọc thêm</Link>
                        <button className={style.bookmark}
                            onClick={(e)=>
                            {
                                e.stopPropagation()
                                const isLogin = localStorage.getItem("isLogin") === "true"
                                if(!isLogin)
                                {
                                    alert("Đăng nhập để có thể lưu bài viết!")
                                    return;
                                }
                                else toggleSavedNews()
                            }}
                            >
                            <i className="fa-solid fa-bookmark" style={{color: isSaved ? "#F59E0B" : "#949494"}}></i>
                        </button>

                    </div>
                </div>

            </div>
        </li>
    )
}

export default CategoryCard

