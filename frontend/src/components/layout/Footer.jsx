import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white p-6">
      <div className="mx-auto container px-6 pt-16 pb-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
                <h2 className="text-lg font-bold">Job Portal</h2>
            </div>
            <div className="flex flex-col space-x-6">
                <a href="#" className="text-gray-400 hover:text-white transition">Home</a>
                <a href="#" className="text-gray-400 hover:text-white transition">Jobs</a>
                <a href="#" className="text-gray-400 hover:text-white transition">About</a>
                <a href="#" className="text-gray-400 hover:text-white transition">Contact</a>
            </div>
            <div className="mt-4 md:mt-0">
                <p className="text-sm text-gray-400">Follow us on:</p>
                <div className="flex flex-col space-x-4 mt-2">
                    <a href="#" className="text-gray-400 hover:text-white transition">Facebook</a>
                    <a href="#" className="text-gray-400 hover:text-white transition">Twitter</a>
                    <a href="#" className="text-gray-400 hover:text-white transition">LinkedIn</a>
                </div>

            </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer