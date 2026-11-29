
import { RouterProvider } from "react-router-dom"
import { router } from "./routers/Routers"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchAllRss } from "./api/rssService"
import { loadData } from "./reducers/NewsSlice"



const App = ()=>
{


    const dispatch = useDispatch()
    const news = useSelector(state => state.news)

    useEffect(()=>
    {
        const loadNews = async()=>
        {
            if(news.length > 0) return;
            const items = await fetchAllRss()
            dispatch(loadData(items))
        }
        loadNews()
    }, [dispatch, news.length])


    return (
        <>
            <RouterProvider router={router}/>
        </>
    )
}

export default App





