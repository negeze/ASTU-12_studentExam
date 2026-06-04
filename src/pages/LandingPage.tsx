import React from "react";
import { useNavigate } from "react-router-dom";

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen  relative overflow-hidden">

      {/* Background Decorations */}
      <div className="absolute w-72 h-72 bg-blue-400 opacity-20 rounded-full -top-20 -left-20 blur-3xl"></div>
      <div className="absolute w-96 h-96 bg-purple-500 opacity-20 rounded-full bottom-0 right-0 blur-3xl"></div>

      <div className="relative z-10 flex flex-col justify-center items-center min-h-screen px-6">

        {/* Logo */}
        <div className="w-28 h-28 rounded-full bg-white shadow-2xl flex items-center justify-center text-6xl mb-8">
          🎓
        </div>

        {/* Title */}
        <h1 className="text-6xl font-extrabold  text-center mb-6">
          Online Exam System
        </h1>

        {/* Subtitle */}
        <p className="text-xl  text-center max-w-3xl mb-10 leading-relaxed">
          Welcome to the modern Computer Based Testing platform.
          Login securely, update your credentials, enter your exam code,
          and complete your examination with confidence.
        </p>

        {/* Button */}
        <button
          onClick={() => navigate("/auth")}
          className="
            bg-white
            text-indigo-700
            px-10
            py-4
            rounded-full
            text-lg
            font-bold
            shadow-2xl
            hover:scale-105
            hover:bg-gray-100
            transition-all
            duration-300
          "
        >
          Get Started →
        </button>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-20 w-full max-w-6xl">

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-lg hover:scale-105 transition">
            <div className="text-5xl mb-4">🔐</div>
            <h2 className="text-2xl font-bold  mb-2">
              Secure Login
            </h2>
            <p className="">
              Safe authentication and password protection for every student.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-lg hover:scale-105 transition">
            <div className="text-5xl mb-4">📝</div>
            <h2 className="text-2xl font-bold  mb-2">
              Online Examination
            </h2>
            <p className="">
              Enter your exam code and take your exams anywhere.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-lg hover:scale-105 transition">
            <div className="text-5xl mb-4">⚡</div>
            <h2 className="text-2xl font-bold  mb-2">
              Instant Results
            </h2>
            <p className="">
              Receive your scores immediately after completing the exam.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-16  text-sm">
          © 2026 Online Exam System • Secure • Reliable • Fast
        </div>

      </div>
    </div>
  );
};

export default LandingPage;