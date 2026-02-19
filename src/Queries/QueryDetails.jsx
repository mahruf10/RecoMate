import React, { useContext } from 'react';
import { useLoaderData } from 'react-router-dom';
import { AuthContext } from '../components/Authentication/AuthProvider';
import axios from 'axios';
const QueryDetails = () => {
    const {user}=useContext(AuthContext)
    const data=useLoaderData()
    console.log(data);
    const handlerecomform=(e)=>{
        e.preventDefault()
    const form=e.target 
    const formData=new FormData(form)
    const queryData=Object.fromEntries(formData.entries())
    const finalquery={
        ...queryData,
        queryId:data._id,
        QueryTitle:data.querytitle,
        ProductName:data.productName,
        userEmail:data.userEmail,
        userName:data.userName,
        RecommenderEmail:user.email,
        RecommenderName:user.displayName,
        currentTime:new Date().toDateString()

    }
    // console.log(finalquery);
    axios.post('https://products-server-7wlabrzng-md-mahrufs-projects.vercel.app/recommendations',finalquery)
    .then(res=>console.log(res.data))
    form.reset()
    }
    return (
        <div>
<div className="hero bg-base-200 py-12">
  <div className="hero-content flex-col lg:flex-row gap-8">

    <img
      src={data.image}
      alt={data.productName}
      className="w-40 md:w-60 rounded-xl shadow-2xl"
    />

    <div className="max-w-xl">

      <h1 className="text-3xl font-bold text-gray-200">
        {data.productName}
      </h1>

      <span className="mt-3 inline-block badge badge-secondary">
        Brand: {data.productBrand}
      </span>

      <h2 className="mt-6 text-2xl md:text-3xl font-bold text-gray-300">
        {data.querytitle}
      </h2>

      <div className="mt-4 rounded-lg bg-gray-50 border-l-4 border-red-500 p-4">
        <h3 className="text-sm font-semibold text-red-600 uppercase mb-2">
          Boycotting Reason
        </h3>
        <p className="text-gray-700 leading-relaxed">
          {data.reason}
        </p>
      </div>

      <hr className="my-6 border-gray-200" />

      <div className="flex items-center gap-3">
        <img
          src={data.userImage}
          alt={data.username}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-medium text-gray-900">
            {data.username}
          </p>
          <p className="text-xs text-gray-500">
            {data.userEmail}
          </p>
        </div>
      </div>

      <p className="mt-2 text-xs text-gray-400">
        Posted on {data.createdAt}
      </p>

    </div>
  </div>
</div>

<h2 className='text-3xl text-center font-bold'>Recommendation Section</h2>
<div>
  <div className="card bg-base-100 w-full max-w-xl shadow-2xl mx-auto">
    <div className="card-body">
      <form onSubmit={handlerecomform} className="fieldset">
        <label className="label">Recommendation Title</label>
        <input
          name="recom_title"
          type="text"
          className="input w-full"
          placeholder="Give a title of recommendation"
        />

        <label className="label">Recommended product Name</label>
        <input
          name="recom_productName"
          type="text"
          className="input w-full"
          placeholder="Product Name"
        />

        <label className="label">Recommended product image</label>
        <input
          name="recom_productImage"
          type="url"
          className="input w-full"
          placeholder="Product image URL"
        />

        <label className="label">Recommendation Reason</label>
        <input
          name="recom_reason"
          type="text"
          className="input w-full"
          placeholder="Give a Reason"
        />

        <button className="btn btn-neutral mt-4 w-full">
          Add Recommendation
        </button>
      </form>
    </div>
  </div>
</div>

        </div>
    );
};

export default QueryDetails;