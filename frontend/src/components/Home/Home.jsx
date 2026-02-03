
import React from 'react'
import { useNavigate } from 'react-router-dom'
function Home() {
  const navigate = useNavigate();
  return (
    <section className="bg-gray-500 text-white m-4 rounded-2xl overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-col-reverse md:flex-row items-center gap-8">
          <div className="w-full md:w-1/2">
            <h1 className="font-bold text-2xl md:text-4xl my-2">Our Excellent Find Job Great Offer</h1>
            <p className="font-light my-4 text-sm md:text-base">There are many variations passages of Lorem Ipsum Fasts by injected humour, or randomised words which...</p>
            <button onClick={() => navigate("/allJobs")} className="px-6 md:px-8 py-3 my-2 bg-blue-600 text-white rounded-2xl cursor-pointer">Let's Start</button>
          </div>

          <div className="w-full md:w-1/2 flex justify-center">
            <img className="rounded-2xl w-72 md:w-[420px] h-auto object-cover" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw1r2SQYZVQv-SI9BudMlH-Ksp97OK1GHyyA&s" alt="hero-logo" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home