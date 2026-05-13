

import { Link, useNavigate } from "react-router-dom"

import {
    useDispatch,
    useSelector
} from "react-redux"

import { logout } from "../Redux/authSlice"

function Header() {

    const dispatch = useDispatch()

    const navigate = useNavigate()

    const user = useSelector(
        state => state.auth.user
    )

    const handleLogout = () => {

        localStorage.removeItem("token")
        localStorage.removeItem("user")

        dispatch(logout())

        navigate("/login")
    }

    return (

        <header className="header">

            <nav>

                <Link to="/courses">
                    Courses
                </Link>

                <Link to="/my-courses">
                    My Courses
                </Link>

            </nav>

            {
                user && (

                    <div>

                        <span>
                            {user.username}
                        </span>

                        <button onClick={handleLogout}>
                            Logout
                        </button>

                    </div>
                )
            }

        </header>
    )
}

export default Header