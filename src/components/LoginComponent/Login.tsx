
import { useState } from 'react'
import scss from './Login.module.scss'
import { account_data } from '../../accounts/accounts.ts'

const Login = ()=>
{

    const [account, setAccount] = useState<{email: string, password: string}>({
        email: '',
        password: ''
    })



    const login = ()=>
    {
        const res = (account.email === account_data.email) && (account.password === account_data.password);
        if(res)
        {
            localStorage.setItem("isLogin", "true")
            window.location.reload()
        }else
        {
            alert("Mật khẩu hoặc email không đúng!")
        }
    }




    return (
            <form className={scss.login_container} onSubmit={(e)=>
                {
                    e.preventDefault()
                    login()
                }}>
                <h1>Đăng nhập</h1>

                <label>
                    Email
                    <input type="text" required value={account.email} onChange={(e)=>
                        {
                            setAccount(prev => ({...prev, email: e.target.value}))
                        }}/>
                </label>
                <label>
                    Mật khẩu
                    <input type="password" value={account.password} required onChange={(e)=>
                        {
                            setAccount(prev => ({...prev, password: e.target.value}))
                        }}/>
                </label>
                <button type='submit'>Đăng nhập</button>
            </form>
    )
}

export default Login
