
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom"

import Login from "./Pages/Login"
import Courses from "./Pages/Courses"
import Detail from "./Pages/Detail"
import MyCourses from "./Pages/MyCourses"

import Header from "./Components/Header"

import ProtectedRoute
from "./Components/ProtectedRoute"

function App() {

    return (

        <BrowserRouter>

            <Header />

            <Routes>

                <Route
                    path="/"
                    element={
                        <Navigate to="/login" />
                    }
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/courses"
                    element={
                        <ProtectedRoute>
                            <Courses />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/course/:id"
                    element={
                        <ProtectedRoute>
                            <Detail />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-courses"
                    element={
                        <ProtectedRoute>
                            <MyCourses />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>
    )
}

export default App