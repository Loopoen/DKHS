

import axios from "axios"

const axiosClient = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com"
})

axiosClient.interceptors.request.use(

    (config) => {

        const token = localStorage.getItem("token")

        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        else {
            window.location.href = "/login"
        }

        return config
    },

    (error) => {
        return Promise.reject(error)
    }
)

export default axiosClient