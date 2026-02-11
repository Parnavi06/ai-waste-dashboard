import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-green-600 to-emerald-800 text-white text-center px-6">
      <h1 className="text-4xl font-bold mb-4">
        Smart AI Waste Management
      </h1>

      <p className="max-w-xl mb-8 text-lg">
        An intelligent dashboard to monitor, analyze and optimize waste
        management using AI-driven insights.
      </p>

      <div className="flex gap-4">
        <Link
          to="/login"
          className="bg-white text-green-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-200"
        >
          Get Started
        </Link>

        <Link
          to="/login"
          className="border border-white px-6 py-2 rounded-lg hover:bg-white hover:text-green-700"
        >
          Login
        </Link>
      </div>
    </div>
  );
}

