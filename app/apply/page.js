"use client";
import { useState } from "react";

export default function ApplyPage() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    qualification: "",
    marks: "",
    address: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const nextStep = () => {
    // Simple validation for Step 1
    if (step === 1) {
      if (!formData.name || !formData.email || !formData.phone) {
        setError("Please fill all required fields.");
        return;
      }
    }

    setError("");
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-10">

      {/* Background */}
      <img
        src="/admission-bg.jpg"
        alt="bg"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Card */}
      <div className="relative z-10 bg-white/95 backdrop-blur-md p-10 rounded-3xl shadow-2xl w-full max-w-3xl">

        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold">
            Admission <span className="text-yellow-400">Application</span>
          </h2>
          <p className="text-gray-500 mt-2">
            Step {step} of 5
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 h-2 rounded-full mb-8">
          <div
            className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
            style={{ width: `${step * 20}%` }}
          ></div>
        </div>

        {/* ================= STEP 1 ================= */}
        {step === 1 && (
          <>
            <h3 className="font-semibold mb-4">Personal Details</h3>

            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                name="name"
                placeholder="Full Name *"
                value={formData.name}
                onChange={handleChange}
                className="p-4 border rounded-xl"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address *"
                value={formData.email}
                onChange={handleChange}
                className="p-4 border rounded-xl"
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number *"
                value={formData.phone}
                onChange={handleChange}
                className="p-4 border rounded-xl"
              />

              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                className="p-4 border rounded-xl"
              >
                <option value="">Select Course</option>
                <option>Digital Marketing</option>
                <option>Hotel Management</option>
              </select>
            </div>

            {error && (
              <p className="text-red-500 mt-4">{error}</p>
            )}
          </>
        )}

        {/* ================= STEP 2 ================= */}
        {step === 2 && (
          <>
            <h3 className="font-semibold mb-4">Academic Details</h3>

            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                name="qualification"
                placeholder="Highest Qualification"
                value={formData.qualification}
                onChange={handleChange}
                className="p-4 border rounded-xl"
              />

              <input
                type="text"
                name="marks"
                placeholder="Percentage / CGPA"
                value={formData.marks}
                onChange={handleChange}
                className="p-4 border rounded-xl"
              />
            </div>
          </>
        )}

        {/* ================= STEP 3 ================= */}
        {step === 3 && (
          <>
            <h3 className="font-semibold mb-4">Upload Documents</h3>

            <input
              type="file"
              className="w-full p-4 border rounded-xl"
            />
          </>
        )}

        {/* ================= STEP 4 ================= */}
        {step === 4 && (
          <>
            <h3 className="font-semibold mb-4">Payment</h3>

            <p className="mb-4">
              Admission Fee: ₹25,000
            </p>

            <button className="bg-yellow-400 px-6 py-3 rounded-xl font-semibold">
              Pay Now
            </button>
          </>
        )}

        {/* ================= STEP 5 ================= */}
        {step === 5 && (
          <div className="text-center">
            <h3 className="text-green-600 text-2xl font-bold">
              🎉 Admission Confirmed!
            </h3>
            <p className="mt-4">
              Thank you for applying. Our team will contact you shortly.
            </p>
          </div>
        )}

        {/* Navigation Buttons */}
        {step < 5 && (
          <div className="flex justify-between mt-10">
            {step > 1 && (
              <button
                onClick={prevStep}
                className="px-6 py-3 border rounded-xl"
              >
                Back
              </button>
            )}

            <button
              onClick={nextStep}
              className="ml-auto bg-yellow-400 hover:bg-yellow-500 px-8 py-3 rounded-xl font-semibold"
            >
              {step === 4 ? "Finish" : "Continue"}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}