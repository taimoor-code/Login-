import React from 'react'
 import { Link } from 'react-router-dom'
import Home from './Home'

const About = () => {
  return (
    <>
      <div className="flex bg-black w-full  sticky top-0 ">

        <div className="flex text-white h-10 justify-center items-center w-full">
          <Link className='ml-6' to="/">Home</Link>
          <Link className='ml-40' to="/about">About</Link>
          <Link className='ml-40' to="/services">Services</Link>
          <Link className='ml-40' to="/login">Login</Link>
          <Link className='ml-40' to="/sign">Sign Up</Link>
          
        </div>
        
      </div>
    </>
  )
}

export default About
