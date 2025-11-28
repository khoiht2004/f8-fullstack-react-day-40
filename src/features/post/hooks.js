import { useSelector } from "react-redux"

function usePost() {
    const data = useSelector(state => state.post)
    return data;
}

export { usePost }