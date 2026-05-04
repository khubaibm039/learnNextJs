import Link from "next/link";

const PageNotFound = () => {
    return (
        <div>
             <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-9xl font-bold">404</h1>
            <h2 className="text-2xl mt-4">Page Not Found!</h2>
            <p className="text-gray-500 mt-2">
                The page you are looking for does not exist.
            </p>
            <Link
                href="/"
                className="mt-6 px-6 py-3 bg-blue-500 text-white rounded-lg"
            >
                Go Back Home
            </Link>
        </div>
        </div>
    );
};

export default PageNotFound;