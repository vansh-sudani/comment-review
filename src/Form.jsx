import React, { useState } from "react";

export default function ProForm() {
  const [form, setForm] = useState({
    name: "",
    lastname: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    address: "",
    age: "",
    category: "",
    hobbies: [],
  });

  const inputStyle =
    "w-full p-3 bg-white/10 border border-gray-300 text-gray-900 rounded-xl focus:outline-none backdrop-blur-md focus:ring-2 focus:ring-blue-400 shadow-sm";

  const labelStyle = "text-gray-700 font-semibold";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleHobbyChange = (hobby) => {
    setForm((prev) => {
      const selected = prev.hobbies.includes(hobby)
        ? prev.hobbies.filter((h) => h !== hobby)
        : [...prev.hobbies, hobby];
      return { ...prev, hobbies: selected };
    });
  };

  const hobbiesList = ["Gym", "Swimming", "Dancing", "Travel"];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300 p-6">
      <form className="w-full max-w-xl bg-white/80 border border-gray-200 p-8 rounded-2xl shadow-xl backdrop-blur-xl">
        <h2 className="text-3xl text-gray-900 font-bold text-center mb-6">
          Registration Form
        </h2>

        <div className="mb-4">
          <label className={labelStyle}>First Name</label>
          <input
            type="text"
            name="name"
            className={inputStyle}
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label className={labelStyle}>Last Name</label>
          <input
            type="text"
            name="lastname"
            className={inputStyle}
            value={form.lastname}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label className={labelStyle}>Email</label>
          <input
            type="email"
            name="email"
            className={inputStyle}
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label className={labelStyle}>Mobile</label>
          <input
            type="text"
            name="mobile"
            className={inputStyle}
            value={form.mobile}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label className={labelStyle}>Password</label>
          <input
            type="password"
            name="password"
            className={inputStyle}
            value={form.password}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label className={labelStyle}>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            className={inputStyle}
            value={form.confirmPassword}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label className={labelStyle}>Age</label>
          <input
            type="number"
            name="age"
            className={inputStyle}
            value={form.age}
            onChange={handleChange}
          />
        </div>

        <div className="mb-6">
          <label className={labelStyle}>Category</label>
          <input
            type="text"
            name="category"
            className={inputStyle}
            value={form.category}
            onChange={handleChange}
            placeholder="Business, Student, Freelancer..."
          />
        </div>

        <div className="mb-6">
          <label className={labelStyle}>Hobbies</label>

          <div className="grid grid-cols-2 gap-3 mt-2">
            {hobbiesList.map((hobby) => (
              <button
                key={hobby}
                type="button"
                onClick={() => handleHobbyChange(hobby)}
                className={`p-3 rounded-xl border text-center transition shadow 
                  ${
                    form.hobbies.includes(hobby)
                      ? "bg-blue-500 text-white border-blue-500"
                      : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                  }`}
              >
                {hobby}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 text-lg font-semibold rounded-xl bg-blue-600 text-white shadow-md hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
