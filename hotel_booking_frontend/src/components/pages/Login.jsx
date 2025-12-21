import React, { useState } from 'react'
import Button from '../reusable/Button'
import Homeimage from '../common/Homeimage'
import { Link } from 'react-router-dom'

function Login() {

  let initialDetails = {
    username:"",
    password:""
  }

  const [lgoinFormDetails, setLgoinFormDetails] = useState(initialDetails);

  function handleChange(name, value){
      setLgoinFormDetails({...lgoinFormDetails, [name]:value})
  }


  function handleSignin(e){
    e.preventDefault()
    console.log("sign in")
    console.log(lgoinFormDetails)
  }






  return (
    <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">

      {/* LEFT SIDE – FORM */}
      <div className="grid place-items-center px-6">
       <div className="w-full max-w-md">

  {/* WELCOME TEXT */}
  <div className="mb-6 px-8">
    <h1 className="text-xl mb-1 font-bold">Welcome Back</h1>
    <p className="text-gray-400">
      Please enter your details to access your booking.
    </p>
  </div>

  {/* FORM */}
  <form className="bg-white rounded-xl px-8 py-6 space-y-4">

            <div>
              <label htmlFor="username" className="block mb-1 font-medium">
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                placeholder="name@mail.com"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                onChange={(e) => handleChange(e.target.name, e.target.value)}
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label htmlFor="password" className="font-medium">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-sky-400 text-sm hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              <input
                type="password"
                id="password"
                name="password"
                placeholder="*************"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                onChange={(e) => handleChange(e.target.name, e.target.value)}

              />
            </div>
<Button text="Sign in" css={" text-lg bg-sky-400 text-white px-6 py-1 rounded-lg  "}/>

          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm">
              Don&apos;t have an account?{' '}
              <Link to="/signup" className="text-sky-500 font-bold hover:underline">
                Sign up for free
              </Link>
            </p>
          </div>

        </div>
      </div>

      {/* RIGHT SIDE – IMAGE */}
     <div className="px-6 py-6 h-full">
  <div className="h-full w-full hidden md:block  overflow-hidden ">
    <Homeimage image_src={"images/login.jpg"}  />
  </div>
</div>

    </div>
  )
}

export default Login
