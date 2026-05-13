// src/pages/Courses.jsx

import { useEffect, useState } from "react"

import {
    useDispatch,
    useSelector
} from "react-redux"

import {
    fetchCourses,
    registerCourse
} from "../Redux/courseSlice"

import { Link } from "react-router-dom"

function Courses() {

    const dispatch = useDispatch()

    const [message, setMessage] = useState("")

    const {
        list,
        loading,
        error
    } = useSelector(
        state => state.courses
    )

    useEffect(() => {

        dispatch(fetchCourses())

    }, [dispatch])

    const handleRegister = (course) => {

        dispatch(registerCourse(course))

        setMessage(
            "Đăng ký khóa học thành công"
        )

        setTimeout(() => {

            setMessage("")

        }, 2000)
    }

    if (loading) {
        return <h2>Loading...</h2>
    }

    if (error) {
        return <h2>{error}</h2>
    }

    return (

        <div>

            {
                message && (

                    <div className="notification">
                        {message}
                    </div>
                )
            }

            <div className="grid">

                {
                    list.slice(0, 12).map(course => (

                        <div
                            className="card"
                            key={course.id}
                        >

                            <h3>
                                {course.title}
                            </h3>

                            <p>
                                {course.body.slice(0, 80)}
                            </p>

                            <div className="buttons">

                                <Link
                                    to={`/course/${course.id}`}
                                >

                                    <button>
                                        Xem chi tiết
                                    </button>

                                </Link>

                                <button
                                    onClick={() =>
                                        handleRegister(course)
                                    }
                                >
                                    Đăng ký
                                </button>

                            </div>

                        </div>
                    ))
                }

            </div>

        </div>
    )
}

export default Courses