"use client";
import { useState } from "react";

import Link from "next/link";



export default function AdmissionPage() {
const [play, setPlay] = useState(false);

  return (
    <section className="relative min-h-screen py-20">

      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/admission-bg.jpg"
          alt="Admission"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Admission <span className="text-yellow-400">Process</span>
          </h1>

          <p className="text-gray-200 mt-4">
            Don’t worry—we’ve kept the admission process easy for everyone.
Just complete each step one by one at your own pace.
We’re here to help you whenever you need guidance.

          </p>
        </div>

 {/* Timeline Section */}
<div className="mt-24 max-w-6xl mx-auto px-4">

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

    {/* Step 1 */}
    <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-xl hover:scale-105 transition duration-300 text-center">
      <div className="w-14 h-14 mx-auto mb-6 bg-yellow-400 rounded-full  text-black font-bold text-xl flex items-center justify-center">
        1
      </div>
      <h3 className="text-xl font-semibold text-white">
        Submit Application
      </h3>
      <p className="text-gray-300 mt-3 text-sm">
        Fill out the admission form with your personal and academic details.
      </p>
    </div>

    {/* Step 2 */}
    <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-xl hover:scale-105 transition duration-300 text-center">
      <div className="w-14 h-14 mx-auto mb-6 bg-yellow-400 rounded-full flex items-center justify-center text-black font-bold text-xl">
        2
      </div>
      <h3 className="text-xl font-semibold text-white">
        Counselling Session
      </h3>
      <p className="text-gray-300 mt-3 text-sm">
        Get expert guidance to choose the right program for your career.
      </p>
    </div>

    {/* Step 3 */}
    <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-xl hover:scale-105 transition duration-300 text-center">
      <div className="w-14 h-14 mx-auto mb-6 bg-yellow-400 rounded-full flex items-center justify-center text-black font-bold text-xl">
        3
      </div>
      <h3 className="text-xl font-semibold text-white">
        Assessment Test
      </h3>
      <p className="text-gray-300 mt-3 text-sm">
        Appear for a basic aptitude or technical evaluation.
      </p>
    </div>

    {/* Step 4 */}
    <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-xl hover:scale-105 transition duration-300 text-center">
      <div className="w-14 h-14 mx-auto mb-6 bg-yellow-400 rounded-full flex items-center justify-center text-black font-bold text-xl">
        4
      </div>
      <h3 className="text-xl font-semibold text-white">
        Document Verification
      </h3>
      <p className="text-gray-300 mt-3 text-sm">
        Submit required documents for eligibility verification.
      </p>
    </div>

    {/* Step 5 */}
    <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-xl hover:scale-105 transition duration-300 text-center">
      <div className="w-14 h-14 mx-auto mb-6 bg-yellow-400 rounded-full flex items-center justify-center text-black font-bold text-xl">
        5
      </div>
      <h3 className="text-xl font-semibold text-white">
        Enrollment Confirmation
      </h3>
      <p className="text-gray-300 mt-3 text-sm">
        Complete the payment and receive official confirmation.
      </p>
    </div>
  </div>
  
{/* Video Section */}
   <div className="mt-16">
  {/* Heading */}
  <div className="text-center mb-12">
    <h2 className="text-4xl font-bold text-white">
      Watch Complete Admission Process
    </h2>
    <p className="text-gray-400 mt-4">
      Understand the full admission journey in this explanation video.
    </p>
  </div>

  <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-xl relative">

    {!play ? (
      <div
        className="relative cursor-pointer group"
        onClick={() => setPlay(true)}
      >
        <img
          src="/admission-bg.jpg"
          alt="Admission Video"
          className="w-full aspect-video object-cover"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center group-hover:scale-110 transition duration-300">
            <span className="text-3xl text-black ml-1">▶</span>
          </div>
        </div>
      </div>
    ) : (
      <iframe
        className="w-full aspect-video"
        src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
        title="Admission Video"
        allow="autoplay"
        allowFullScreen
      ></iframe>
    )}

  </div>
</div>
</div>

{/* Apply Button */}
<div className="text-center mt-20">
  <Link href="/apply">
    <button className="bg-yellow-400 text-black font-semibold px-10 py-4 rounded-full shadow-lg hover:bg-yellow-300 transition duration-300">
      Apply Now
    </button>
  </Link>
</div>
      </div>
    </section>
  );
}
