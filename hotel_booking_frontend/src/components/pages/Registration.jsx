    import React from 'react'
    import Homeimage from '../common/Homeimage'
    import Button from '../reusable/Button'
    import { Link } from 'react-router-dom'
import { useState } from 'react'
import { MdEmail, MdOutlineAlternateEmail, MdOutlineEmail } from 'react-icons/md'

    function Registration() {

let initialDetails = {
    username:"",
    email:"",
    phone:"",
    password:""
  }

  const [registrationFormDetails, setRegistrationFormDetails] = useState(initialDetails);

  function handleChange(name, value){
      setRegistrationFormDetails({...registrationFormDetails, [name]:value})
  }


        function handleSignup(e){
            e.preventDefault()
            console.log("signup")
            console.log(registrationFormDetails)
        }






    return (
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen m-6">
  {/* Left SIDE – IMAGE */}
<div className="px-6 py-6 h-full">
  <div className="h-full w-full hidden md:block overflow-hidden">
    <Homeimage image_src={"images/signup.jpg"} />
  </div>
</div>
        {/* Right SIDE – FORM */}
        <div className="grid place-items-center px-6">
        <div className="w-full max-w-md">

    {/* WELCOME TEXT */}
    <div className="mb-6 px-8">
        <h1 className="text-xl mb-1 font-bold">Create Your Account</h1>
        <p className="text-sky-400">
            Unlock exclusive deals on world's best hotel.
        </p>
    </div>

    {/* FORM */}
    <form 
    className="bg-white rounded-xl px-8 py-6 space-y-4" 
    onSubmit={handleSignup}>

                <div>
                <label htmlFor="username" className="block mb-1 font-medium">
                    Username
                </label>
                <input
                    type="text"
                    id="username"
                    name="username"
                    placeholder="eg.Jhon"
                    className="rounded-2xl w-full border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    onChange={(e) => handleChange(e.target.name, e.target.value)}
               />
                </div>

                <div>
                <label htmlFor="email" className="block mb-1 font-medium">
                    Email
                </label>
              <div className='relative'>
                  <input
                    type="text"
                    id="emal"
                    name="email"
                    placeholder="eg.Jhon@mail.com"
                    className=" rounded-2xl w-full border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    onChange={(e) => handleChange(e.target.name, e.target.value)}

                />
                {/* <MdEmail className='absolute top-3 left-2' /> */}
                {/* <MdOutlineEmail className='absolute top-3 left-2' />
                <MdOutlineEmail className='absolute top-3 left-2' /> */}
                {/* <MdOutlineAlternateEmail className='absolute top-3 left-2' /> */}


              </div>
                </div>

                <div>
                <label htmlFor="phone" className="block mb-1 font-medium">
                    Phone
                </label>
                <input
                    type="number"
                    id="phone"
                    name="phone"
                    placeholder="eg.+91-"
                    className="rounded-2xl w-full border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    onChange={(e) => handleChange(e.target.name, e.target.value)}
               />
                </div>

                <div>
                <div className="flex justify-between items-center mb-1">
                    <label htmlFor="password" className="font-medium">
                    Password
                    </label>
                
                </div>

                <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="*************"
                    className="rounded-2xl w-full border px-3 py-2 focus:outline-none  focus:ring-2 focus:ring-sky-400"
                    onChange={(e) => handleChange(e.target.name, e.target.value)}

                />
                </div>

<Button text="Sign up" css={" text-lg bg-sky-400 text-white px-6 py-1 rounded-lg  "}/>
            </form>

            <div className="mt-6 text-center">
                <p className="text-gray-500 text-sm">
                Already have an account?{' '}
                <Link to="/login" className="text-sky-500 font-bold hover:underline">
                    Login
                </Link>
                </p>
            </div>

            </div>
        </div>

        

        </div>
    )
    }

    export default Registration