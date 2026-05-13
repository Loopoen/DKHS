// src/pages/Login.jsx
import { useState } from "react"

import { useDispatch } from "react-redux"

import { useNavigate } from "react-router-dom"

import { loginSuccess }
from "../Redux/authSlice"

function Login() {

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const dispatch = useDispatch()

    const navigate = useNavigate()

    const handleLogin = (e) => {

        e.preventDefault()

        if (
            username === "admin"
            &&
            password === "123456"
        ) {

            const fakeToken = "token_fake"

            const user = {
                username
            }

            localStorage.setItem(
                "token",
                fakeToken
            )

            localStorage.setItem(
                "user",
                JSON.stringify(user)
            )

            dispatch(
                loginSuccess({
                    token: fakeToken,
                    user
                })
            )

            navigate("/courses")
        }
        else {
            setError(
                "Sai tài khoản hoặc mật khẩu"
            )
        }
    }

    return (

        <div className="login-container">

            <form onSubmit={handleLogin}>

                <h2>Login</h2>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) =>
                        setUsername(e.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                <button type="submit">
                    Login
                </button>

                {
                    error &&
                    <p>{error}</p>
                }

            </form>

        </div>
    )
}

export default Login