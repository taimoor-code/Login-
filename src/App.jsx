import { useState } from 'react'
import Home from "./component/Home";
import About from "./component/About";
import Login from "./component/Login";
import Services from "./component/Services";
import Sign from "./component/Sign";
import ProtectedRoute from './component/ProtectedRoute';
import {  Routes, Route, Navigate} from 'react-router-dom' 

function App() {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path="/" element={ <Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/sign" element={<Sign />} />
          <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
          <Route path="/services" element={<ProtectedRoute><Services /></ProtectedRoute>} />
      </Routes>
    
    </>
    
  )
}

export default App
