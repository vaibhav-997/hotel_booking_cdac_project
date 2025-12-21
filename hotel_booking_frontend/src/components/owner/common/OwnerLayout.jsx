import React from 'react'
import { Outlet } from 'react-router-dom'
import OwnerNavBar from './OwnerNavBar'
import { BiBell } from 'react-icons/bi'
import { RxAvatar } from 'react-icons/rx'
import OwnerSideBar from './OwnerSideBar'

function OwnerLayout() {
  return (
    <div className="grid grid-cols-12 min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <aside className="col-span-12 md:col-span-2 bg-white h-screen sticky top-0">
        <OwnerSideBar />
      </aside>

      {/* MAIN SECTION */}
      <div className="col-span-12 md:col-span-10 grid grid-rows-[64px_1fr] items-center">

        {/* NAVBAR */}
        <header className="grid grid-cols-12 items-center px-6 bg-white border-b text-gray-300 ">

          {/* SEARCH / NAV */}
          <div className="col-span-9 flex items-center text-black">
            <OwnerNavBar />
          </div>

          {/* BELL */}
          <div className="col-span-1 flex justify-end items-center text-black">
            <BiBell size={20} className="cursor-pointer" />
          </div>

          {/* PROFILE */}
          <div className="col-span-2 flex justify-start items-center p-2 gap-2 text-black border-l m-3 ">
            <RxAvatar size={22} />
            <span className="text-sm font-medium">Admin</span>
          </div>

        </header>

        {/* CONTENT */}
        <main className="p-6 bg-gray-50 overflow-y-auto w-full h-full">
          <Outlet />
        </main>

      </div>
    </div>
  )
}

export default OwnerLayout
