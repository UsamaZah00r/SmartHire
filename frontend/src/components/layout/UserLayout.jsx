import React from 'react'
import { Outlet } from 'react-router-dom'
import UserHeader from './UserHeader'
import UserFooter from './UserFooter'

function UserLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
        <UserHeader/>
        <main className="flex-grow">
          {children || <Outlet />}
        </main>
        <UserFooter/>
    </div>
  )
}

export default UserLayout