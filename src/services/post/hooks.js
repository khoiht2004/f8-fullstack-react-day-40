import { SET_POST, usePost } from "@/features/post";
import httpRequest from "@/utils/httpRequest";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

export function useFetchPost() {
    const [isLoading, setIsLoading] = useState(true)
    const dispatch = useDispatch();
    const { posts } = usePost();

    useEffect(() => {
        try {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setIsLoading(true);
            httpRequest.get("/posts")
                .then((response) => {
                    dispatch({ type: SET_POST, payload: response.data })
                })
                .finally(() => {
                    setIsLoading(false);
                })
        } catch (error) {
            throw new Error("Error", error);
        }
    }, [dispatch, setIsLoading])

    return { isLoading, posts }
}