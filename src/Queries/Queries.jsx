import React from 'react';
import { NavLink, useLoaderData } from 'react-router-dom';

const Queries = () => {
    const data=useLoaderData()
    console.log(data);
    return (
        <div className='grid grid-cols-1 md:grid-cols-3'>
        {
            data.map(item=><div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
    className='max-w-64 rounded-xl'
      src={item.image}
      alt="products" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{item.querytitle}</h2>
    <p><span className='text-[18px] text-red-400'>Reason: </span>{item.reason}</p>
   
    <div className="card-actions items-center">
      <p className='badge badge-dash badge-secondary'>recommendationCount: <span className='text-green-600  font-bold'> {item.recommendationCount} </span></p>
   <NavLink to={`/query/${item._id}`}>  <button className="btn btn-primary bg-black">Recommand</button></NavLink>  
    </div>
  </div>
</div>)
        }
        </div>
    );
};

export default Queries;