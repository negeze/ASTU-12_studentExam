import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ExamCodePage: React.FC = () => {
  const navigate = useNavigate();
  const [examCode, setExamCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!examCode.trim()) {
      alert("Please enter the exam code.");
      return;
    }

    // Later you can validate the code with your backend API
    console.log("Exam Code:", examCode);

    // Navigate to the exams page
    navigate("/home");
  };

  return (
    <div className="min-h-screen flex items-center justify-center ">

      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">

        <div className="text-center mb-8">
          <div className="text-5xl mb-3">📝</div>

          <h1 className="text-3xl font-bold text-gray-900">
            Enter Exam Code
          </h1>

          <p className=" mt-2">
            Please enter the exam code provided by your instructor.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Example: SWE-2026-001"
            value={examCode}
            onChange={(e) => setExamCode(e.target.value)}
            className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 mb-6 text-center text-lg uppercase"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Continue
          </button>

        </form>

      </div>

    </div>
  );
};

export default ExamCodePage;