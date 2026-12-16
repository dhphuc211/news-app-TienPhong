import {createBrowserRouter, useParams} from "react-router-dom";
import MainContent from "../ContentContainer/ContentContainer";
import TrangChu from "../pages/TrangChu/TrangChu";
import Error from "../Error/Error";
import { tabs } from "../Header/HeaderData";
import SearchResult from "../pages/SearchResult/SearchResult";
import CategoryPage from "../components/CategoryPage/CategoryPage";
import SavedNews from "../pages/SavedNews/SavedNews";
import ViewedNews from "../pages/ViewedNews/ViewedNews";
import ArticleDetail from "../pages/ArticleDetail/ArticleDetail";
import BanDocLamBao from "../pages/BanDocLamBao/BanDocLamBao.tsx";

const Category = ()=>{
    const {route=''} = useParams();
    return <CategoryPage key={route} slug={route}></CategoryPage>

};



export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainContent />,
        errorElement: <Error />,
        children:[
            {
                index: true,
                element: <TrangChu/>
            },
            ...tabs
                .filter(tab => tab.route !== '/')
                .map((tab) => (
                {
                    path: tab.route,
                    element: <tab.component/>
                }
            )),
            {
                path: '/search-news/:keyword',
                element: <SearchResult/>
            },

            {
                path: '/saved-news',
                element: <SavedNews/>
            },
            {
                path: '/viewed-news',
                element: <ViewedNews/>
            },
            {
                path:'/bai-viet/:slug',
                element:<ArticleDetail/>
            },
            {
                path:'/ban-doc',
                element:<BanDocLamBao/>
            },
            {
                path:':route', //đưa xuống cuối để fallback cho rss
                element:<Category/>
            }

        ]
    }
])
