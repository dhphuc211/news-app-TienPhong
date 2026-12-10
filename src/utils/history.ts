import type { NewsCardType } from '../components/NewsCard/NewsCard'
import { normalizeText } from './text'

const SEARCH_KEY = 'search_history'
const VIEWED_KEY = 'viewed_newss'
const MAX_SEARCH = 8
const MAX_VIEWED = 30

const readList = <T,>(key: string): T[] =>
{
    try
    {
        const data = localStorage.getItem(key)
        return data ? JSON.parse(data) : []
    }catch
    {
        return []
    }
}

// ---------- Lịch sử tìm kiếm ----------
export const getSearchHistory = (): string[] => readList<string>(SEARCH_KEY)

export const addSearchHistory = (keyword: string): void =>
{
    const key = normalizeText(keyword)
    const list = getSearchHistory().filter((item) => normalizeText(item) !== key)
    localStorage.setItem(SEARCH_KEY, JSON.stringify([keyword, ...list].slice(0, MAX_SEARCH)))
}

export const removeSearchHistory = (keyword: string): string[] =>
{
    const list = getSearchHistory().filter((item) => item !== keyword)
    localStorage.setItem(SEARCH_KEY, JSON.stringify(list))
    return list
}

export const clearSearchHistory = (): void => localStorage.removeItem(SEARCH_KEY)

// ---------- Lịch sử bài đã xem ----------
export const getViewed = (): NewsCardType[] => readList<NewsCardType>(VIEWED_KEY)

export const addViewed = (news: NewsCardType): void =>
{
    const list = getViewed().filter((item) => item.link !== news.link)
    localStorage.setItem(VIEWED_KEY, JSON.stringify([news, ...list].slice(0, MAX_VIEWED)))
}

export const clearViewed = (): void => localStorage.removeItem(VIEWED_KEY)
