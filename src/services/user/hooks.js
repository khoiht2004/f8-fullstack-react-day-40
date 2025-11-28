import { SET_USER, useUser } from "@/features/user";
import httpRequest from "@/utils/httpRequest";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux"

export function useFetchUser() {
    const { user } = useUser();
    const dispatch = useDispatch();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        const fetchUsers = async () => {
            try {
                setIsLoading(true);
                const response = await httpRequest.get("/users");
                if (isMounted) {
                    dispatch({ type: SET_USER, payload: response.data });
                }
            } catch (error) {
                console.error("Lỗi khi gọi API:", error);
            } finally {
                // Để setTimeout cho anh Dũng thấy animation Loading =))
                setTimeout(() => {
                    if (isMounted) { setIsLoading(false) }
                }, 1000);
            }
        };
        fetchUsers();

        return () => {
            isMounted = false;
        };
    }, [dispatch]);

    return { isLoading, user }
}