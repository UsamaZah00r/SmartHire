import React from 'react'

const MainHeader = () => {
  return (
    <div className="bg-white shadow-md py-4 px-6 flex items-center justify-between fixed top-0 left-0 right-0 z-20">
        <header className="flex items-center justify-between w-full">
        <h1 className="text-2xl font-bold text-gray-900">Job Portal</h1>
        <nav>
          <ul className="flex space-x-6 font-bold text-lg">
            <li>
                <a href="#" className="text-gray-700 hover:text-indigo-600 transition">Home</a>
            </li>
            <li>
                <a href="#" className="text-gray-700 hover:text-indigo-600 transition">Jobs</a>
            </li>
            <li>
                <a href="#" className="text-gray-700 hover:text-indigo-600 transition">About</a>
            </li>
            <li>
                <a href="#" className="text-gray-700 hover:text-indigo-600 transition">Contact</a>
            </li>
          </ul>
        </nav>
        <div className="flex items-center gap-4"> 
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-500 transition">Get Started</button>
        <button className='bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-500 transition'>Login</button>
        </div>
        </header>
    </div>
  )
}

export default MainHeader