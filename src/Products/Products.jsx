import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { FaStar } from "react-icons/fa6";
import { IoMdCart } from "react-icons/io";
import axios from 'axios';
const Products = () => {
    const [products,setproducts]=useState([])
    const {category}=useParams()

    useEffect(()=>{
        axios.get('https://products-server-7wlabrzng-md-mahrufs-projects.vercel.app/products',{withCredentials:true})
        // .then(res=>res.json())
        .then(res=>setproducts(res.data))
    },[])
    const filterProducts=products.filter(product=>product.category===category)
    return (
        <div className='md:grid grid-cols-3'>
            {
                filterProducts.map(product=><div className="card bg-base-100 w-96 shadow-sm ">
  <figure>
<div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100">
  <img
    className="w-full h-full object-cover"
    src={product.image}
  />
</div>



  </figure>
  <div className="card-body">
    <h2 className="card-title">{product.name}</h2>
    <p>{product.description}</p>
    <p className="badge badge-dash badge-secondary">Stock:{product.stock}</p>
    <div className="card-actions flex justify-end">
        <p className='flex items-center gap-2'>{product.rating}<FaStar color='gold'/></p>
        <button className="relative group">
  <IoMdCart color="orange" size={30} />

  <span className="
    absolute -top-10 left-1/2 -translate-x-1/2
    whitespace-nowrap
    rounded-md bg-black px-2 py-1 text-xs text-white
    opacity-0 group-hover:opacity-100
    transition-opacity duration-200
    pointer-events-none
  ">
    Add to cart
  </span>
</button>
    </div>
  </div>
</div>)
            }
        </div>
    );
};

export default Products;