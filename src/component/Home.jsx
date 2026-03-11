 import React,{useState,useEffect} from 'react'
 import { Link } from 'react-router-dom'
 const Home = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  useEffect(() => {
fetch("https://fakestoreapi.com/products")
.then((res)=>res.json())
.then((data)=> {setProducts(data)

})

  }, [])
  if(selectedProduct){
return(

<div className="p-10">

<button 
className="mb-6 bg-gray-300 px-4 py-2 rounded"
onClick={()=>setSelectedProduct(null)}
>
Back
</button>

<img 
src={selectedProduct.image}
className="h-60 mx-auto"
/>

<h1 className="text-xl font-bold mt-4">
{selectedProduct.title}
</h1>

<p className="mt-3">
{selectedProduct.description}
</p>

<p className="text-green-600 font-bold mt-4">
${selectedProduct.price}
</p>

</div>

)
}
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
      <div className="bg-gray-800 "> 
       
<div className="p-10 grid grid-cols-4 gap-6">

{products.map((product)=>(
<div key={product.id} onClick={()=>setSelectedProduct(product)} className="border p-4 rounded shadow">

<img 
src={product.image} 
className="h-40 mx-auto object-contain"
/>

<h2 className="mt-3 font-bold text-sm">
{product.title}
</h2>

<p className="text-green-600 font-semibold">
${product.price}
</p>

<button className="mt-3 bg-blue-500 text-white px-4 py-2 rounded">
Add to Cart
</button>

</div>
))}

</div>

      </div>
     </>
   )
 }
 
 export default Home
 