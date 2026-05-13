

import {
    useEffect,
    useState
} from "react"

import { useParams }
from "react-router-dom"

import axiosClient
from "../Api/axiosClient"

function Detail() {

    const { id } = useParams()

    const [course, setCourse]
    = useState(null)

    useEffect(() => {

        const fetchDetail = async () => {

            const response =
                await axiosClient.get(
                    `/posts/${id}`
                )

            setCourse(response.data)
        }

        fetchDetail()

    }, [id])

    if (!course) {
        return <h2>Loading...</h2>
    }

    return (

        <div>

            <h2>
                ID: {course.id}
            </h2>

            <h1>
                {course.title}
            </h1>

            <p>
                {course.body}
            </p>

        </div>
    )
}

export default Detail