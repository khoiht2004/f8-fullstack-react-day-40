import { useFetchPost } from "@/services/post"

function PostList() {
    const { isLoading, posts } = useFetchPost();

    return (
        <>
            <ul>
                {isLoading ? (
                    <div>Loading...</div>
                ) : (
                    posts.map(post => (
                        <li key={post.id}>
                            {post.id}. {post.title}
                        </li>
                    ))
                )}
            </ul>
        </>
    )
}

export default PostList