import React,{useState} from 'react'
import { Link,useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle login logic here
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((t) => t.email === email && t.password === password);
    if (user) {
      localStorage.setItem("currentUser",JSON.stringify(user));
      navigate("/");
    }else{
      setError("Invalid email or password");
      
    }

  }

  return (
    <>
      <div className="flex items-center justify-center h-screen bg-blue-100">
        <div className="flex items-center justify-center  bg-white p-8 rounded shadow-lg w-full max-w-md">

      <form action="onsubmit" className="flex flex-col" onSubmit={handleSubmit}>
        <h1 className="text-3xl font-bold text-center mt-5">Login Page</h1>
<div className="mt-6">
  <p className="mb-2 text-center font-bold">Email</p>
  <input type="email" onChange={(e)=> setEmail(e.target.value)} className=" border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder='Enter your email' />
</div>
<div className="mt-6">
  <p className="mb-2 text-center font-bold">
    Password
  </p>
  <input type="password"onChange={(e)=> setPassword(e.target.value)} className="border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder='Enter your password' />
</div>
<div className="mt-6 text-center">
  <button type="submit" className=" bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
    Login
  </button>
<div className="mt-6 text-center">
  <p className="text-red-500">{error}</p>
</div>
</div>
<div className="mt-6 text-center">
  <p className="text-gray-600">
    Don't have an account?{' '}
    <Link to="/sign" className="text-blue-500 hover:underline">
      Sign up
    </Link>
  </p>
</div>

      </form>
        </div>
      </div>
    </>
  )
}

export default Login
