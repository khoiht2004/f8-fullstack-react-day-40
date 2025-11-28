import { NavLink, Outlet } from "react-router"

function DefaultLayout() {
    return (
        <div>
            <nav className="h-15 bg-purple-300">
                <ul className="flex items-center justify-around h-full font-medium text-xl">
                    <li>
                        <NavLink to="/"
                            className={`px-3 py-1.5 hover:bg-purple-400 rounded-xl`}
                        >Post List Page</NavLink >
                    </li>
                    <li>
                        <NavLink to="user-page"
                            className="px-3 py-1.5 hover:bg-purple-400 rounded-xl"
                        >User List Page</NavLink>
                    </li>
                </ul>
            </nav>
            <main className="px-5 mt-2">
                <Outlet />
            </main>
        </div>
    )

}

export default DefaultLayout