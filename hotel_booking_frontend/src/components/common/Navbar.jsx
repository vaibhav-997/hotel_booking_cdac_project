import React from 'react'
import Button from '../reusable/Button'
import { Link } from 'react-router-dom'

const NavLinks = [
    {
        name:"Home",
        to:"/"
    },
    {
        name:"Search",
        to:"/search"
    },
    {
        name:"Booking",
        to:"/booking"
    },{
        name:"Profile",
        to:"/profile"
    }
]


function Navbar() {


    
  return (
    <div className="navbar shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
       {
    NavLinks.map(value =>(
             <Link key={value.name} to={value.to}> <li  className='hover:text-sky-400 mx-3 hover:cursor-pointer'>{value.name}</li></Link>
    ))
}
      </ul>

    </div>
    <a className="btn btn-ghost text-xl">daisyUI</a>
    
  </div>
    <div className="navbar-end lg:hidden mx-6">
          <a className="btn btn-sm rounded-md bg-sky-400 text-white px-6">Login</a>
</div>
  <div className="navbar-end hidden lg:flex mx-6">
    <ul className="menu menu-horizontal px-1 ">
  {
    NavLinks.map(value =>(
             <Link key={value.name} to={value.to}> <li  className='hover:text-sky-400 mx-3 hover:cursor-pointer'>{value.name}</li></Link>
    ))
}     
    </ul>

    <Link onClick={()=> console.log()} to={"/login"}><Button text="Login" css={" text-lg bg-sky-400 text-white px-6 py-1 rounded-lg  "}/></Link>
  </div>
</div>
  )
}

export default Navbar