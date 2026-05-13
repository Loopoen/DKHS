

import {
    createAsyncThunk,
    createSlice
} from "@reduxjs/toolkit"

import axiosClient from "../Api/axiosClient"

const savedCourses =
    JSON.parse(localStorage.getItem("myCourses"))
    || []

export const fetchCourses = createAsyncThunk(

    "courses/fetchCourses",

    async () => {

        const response =
            await axiosClient.get("/posts")

        return response.data
    }
)

const courseSlice = createSlice({

    name: "courses",

    initialState: {

        list: [],
        loading: false,
        error: null,
        myCourses: savedCourses
    },

    reducers: {

        registerCourse: (state, action) => {

            const exists = state.myCourses.find(
                item => item.id === action.payload.id
            )

            if (!exists) {

                state.myCourses.push(action.payload)

                localStorage.setItem(
                    "myCourses",
                    JSON.stringify(state.myCourses)
                )
            }
        }
    },

    extraReducers: (builder) => {

        builder

        .addCase(fetchCourses.pending, (state) => {

            state.loading = true
        })

        .addCase(fetchCourses.fulfilled,
            (state, action) => {

            state.loading = false
            state.list = action.payload
        })

        .addCase(fetchCourses.rejected, (state) => {

            state.loading = false
            state.error = "Lỗi tải dữ liệu"
        })
    }
})

export const {
    registerCourse
} = courseSlice.actions

export default courseSlice.reducer