import React from "react";
import { useNavigate } from "react-router-dom";

const AuthPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br  flex items-center justify-center px-4">

      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-10 max-w-md w-full text-center">

        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-white flex items-center justify-center text-4xl">
          🎓
        </div>

        <h1 className="text-4xl font-bold  mb-3">
          Welcome Back
        </h1>

        <p className=" mb-8">
          Access your exams, track your progress, and improve your knowledge.
        </p>

        <div className="space-y-4">

          <button
            onClick={() => navigate("/login")}
            className="w-full py-4 rounded-xl bg-blue-500 text-white font-semibold text-lg hover:bg-blue-600 hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Student Login
          </button>

          
        </div>

        <div className="mt-8 border-t border-white/20 pt-6">
          <div className="grid grid-cols-3 gap-3  text-sm">

            <div>
              <div className="text-2xl mb-1">📝</div>
              <p>Online Exams</p>
            </div>

            <div>
              <div className="text-2xl mb-1">⚡</div>
              <p>Instant Results</p>
            </div>

            <div>
              <div className="text-2xl mb-1">🏆</div>
              <p>Track Progress</p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};

export default AuthPage;