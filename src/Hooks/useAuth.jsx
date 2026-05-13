

import { useSelector } from "react-redux"

function useAuth() {

    const token = useSelector(
        state => state.auth.token
    )

    return !!token
}

export default useAuth