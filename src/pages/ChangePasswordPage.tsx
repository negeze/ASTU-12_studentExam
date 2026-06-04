// Copyright 2026 nege

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ChangePasswordPage: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      alert("New Password and Confirm Password do not match.");
      return;
    }

    console.log(formData);

    // Later call your backend API here

    navigate("/examcode");
  };

  return (
    <div className="min-h-screen flex justify-center items-center ">

      <div className="bg-white w-[430px] p-8 rounded-2xl shadow-2xl">

        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🔒</div>

          <h1 className="text-3xl font-bold">
            Change Password
          </h1>

          <p className="text-gray-500 mt-2">
            Before starting your exam, please update your password.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Current Password
            </label>

            <input
              type="password"
              name="currentPassword"
              placeholder="Enter Current Password"
              className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.currentPassword}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              New Password
            </label>

            <input
              type="password"
              name="newPassword"
              placeholder="Enter New Password"
              className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.newPassword}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 font-medium">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm New Password"
              className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-xl font-semibold hover:bg-blue-700 transition duration-300"
          >
            Save & Continue
          </button>

        </form>

      </div>

    </div>
  );
};

export default ChangePasswordPage;