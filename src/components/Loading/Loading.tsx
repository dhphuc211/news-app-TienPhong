import scss from './Loading.module.scss'


const Loading = ()=>
{
    return (
        <main className={scss.main}>
            <div className={scss.spinner}>
                <div></div>
                <h1>Đang tải nội dung...</h1>
            </div>
        </main>
    )
}

export default Loading
