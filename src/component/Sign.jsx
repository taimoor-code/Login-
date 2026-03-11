import React,{useState} from 'react'
import { Link,useNavigate } from 'react-router-dom';
const Sign = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [confirmPassword, setConfirmPassword] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle sign-up logic here
    
      if (password !== confirmPassword) {
        setError('Passwords do not match');
        return;
      }  
       if(!email || !password || !name || !confirmPassword){
        setError('Please fill in all fields');
        return;

      }
const newUser = {
      name,
      email,
      password}
      const users = JSON.parse(localStorage.getItem("users")) || [];
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      alert("Sign up successful! Please log in.");
      navigate("/login");
  };

  return (
    <>
    <div className="flex items-center justify-center h-screen bg-blue-100"> 
      <div className=" bg-white p-8 rounded shadow-md w-full max-w-md">
        <form action="onSubmit" className="flex flex-col text-center" onSubmit={handleSubmit}>
        <p className=" text-center text-3xl font-bold my-5 ">Sign Up</p>
        <div className="mb-4 flex flex-col">
          <p className="block text-gray-700 text-lg font-bold mb-2">Name</p>
          <input type="text"placeholder='Enter your Name'onChange={(e) => setName(e.target.value)} className='border border-gray-900 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500' />
        </div>
        <div className="mb-4 flex flex-col">
          <p className="block text-gray-700 text-lg font-bold mb-2">Email</p>
          <input type="email" placeholder='Enter your email' onChange={(e) => setEmail(e.target.value)} className='border border-gray-900 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500' />
        </div>
        <div className="mb-4 flex flex-col">
          <p className="block text-gray-700 text-lg font-bold mb-2">Password</p>
          <input type="password" placeholder='Enter your Password' onChange={(e) => setPassword(e.target.value)} className="border border-gray-900 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="mb-4 flex flex-col">
          <p className="block text-gray-700 text-lg font-bold mb-2">Confirm Password</p>
          <input type="password" placeholder='Confirm your Password' onChange={(e) => setConfirmPassword(e.target.value)} className="border border-gray-900 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="mb-4">
          <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-3 mt-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500">
            Sign Up
          </button>
        </div>
        <div className="text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-500 hover:text-blue-700 font-bold">
              Log in
            </Link>
          </p>
          <p className="text-red-500">{error}</p>
        </div>
        </form>
      </div>
    </div>
      
    </>
  )
}

export default Sign
