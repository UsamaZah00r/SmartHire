import { Link } from "react-router-dom";
import { Frown } from "lucide-react";

const PageNotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6">
      <div className=" p-10 text-center">
        <div className="flex justify-center mb-4">
          <Frown className="w-16 h-16 text-red-500" />
        </div>

        <h1 className="text-6xl font-extrabold text-gray-800 mb-2">
          404 Error
        </h1>

        <p className="text-gray-600 text-2xl mb-6">
          Page Not Found
        </p>

        <Link
          to="/"
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-500 transition font-medium"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default PageNotFound;
