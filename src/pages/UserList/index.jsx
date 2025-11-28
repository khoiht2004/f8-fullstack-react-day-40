import { useFetchUser } from '@/services/user';
import { CircularProgress } from '@mui/material';

function UserList() {
    const { isLoading, user } = useFetchUser();

    const iconStyle = "w-5 h-5 shrink-0 ";
    const infoStyle = "flex items-center gap-3 text-gray-600 select-none";

    return (
        <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 py-8 px-4">
            {isLoading ? (
                <div className="flex justify-center items-center min-h-[60vh]">
                    <CircularProgress size={60} />
                </div>
            ) : (
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <h1 className="text-4xl font-bold text-gray-800 mb-2">
                            Danh Sách Users
                        </h1>
                    </div>

                    {/* Grid Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {user.map((user) => (
                            <div
                                key={user.id}
                                className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
                            >
                                {/* Card Body */}
                                <div className="px-6 p-6">
                                    {/* Name */}
                                    <h3 className="text-xl font-bold text-gray-800 mb-4 truncate">{user.name}</h3>

                                    {/* Info List */}
                                    <div className="space-y-3">
                                        {/* Phone */}
                                        <div className={`${infoStyle}`}>
                                            <svg
                                                className={`${iconStyle}`}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                                />
                                            </svg>
                                            <span className="text-sm truncate">
                                                {user.phone}
                                            </span>
                                        </div>

                                        {/* Email */}
                                        <div className={`${infoStyle}`}>
                                            <svg
                                                className={`${iconStyle}`}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                                />
                                            </svg>
                                            <span className="text-sm truncate">
                                                {user.email}
                                            </span>
                                        </div>

                                        {/* Website */}
                                        <div className={`${infoStyle}`}>
                                            <svg
                                                className={`${iconStyle}`}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                                                />
                                            </svg>

                                            <a href={`https://${user.website}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-sm text-blue-500 hover:underline truncate"
                                            >
                                                {user.website}
                                            </a>
                                        </div>
                                    </div>

                                    {/* Action Button (Optional) */}
                                    <button className="mt-4 w-full bg-linear-to-r from-blue-500 to-purple-600 text-white py-2 px-4 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-medium cursor-pointer">
                                        Xem chi tiết
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )
            }
        </div >
    );
}

export default UserList