import React, { useContext } from 'react';
import { AuthContext } from '../components/Authentication/AuthProvider';
import axios from 'axios';
import Swal from 'sweetalert2';
const AddQueries = () => {
    const {user}=useContext(AuthContext)
   const handleform = (e) => {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);
  const queryData = Object.fromEntries(formData.entries());

  const finalData = {
    ...queryData,
    userEmail: user.email,
    userName: user.displayName,
    userImage: user.photoURL,
    createdAt: new Date().toISOString(),
    recommendationCount: 0
  };



  axios.post('https://products-server-ruby.vercel.app/queries', finalData)
    .then(res => {
      console.log(res.data)
    Swal.fire({
                      title: 'Your Query has been added',
                      icon: "success",
                      draggable: true
                    });

    })
    .catch(err => console.log(err));
    form.reset()

};

    return (
        <div>
           {/* <div className="card bg-base-100 w-3/4 mx-auto my-12 shadow-2xl ">
      <div className="card-body">
        <form onSubmit={handleform} className="fieldset">
          <label className="label">Product Name</label>
          <input name='name' type="text" className="input w-full" placeholder="Enter the Product Name" />
          <label className="label">Product Brand</label>
          <input name='brand' type="text" className="input w-full" placeholder="Product Brand" />
          <label className="label">Category</label>
          <select name='category' defaultValue="Pick a Category" className="select select-ghost">
             <option disabled={true}>Pick a Category</option>
             <option>Furniture</option>
             <option>Gadgets</option>
             <option>Phone</option>
         </select>
          <label className="label">Price </label>
          <input name='price' type="text" className="input w-full" placeholder="Price" />
          <label className="label">Stock </label>
          <input name='stock' type="text" className="input w-full" placeholder="stock" />
          <label className="label">Product Image-URL </label>
          <input name='image' type="url" className="input w-full" placeholder="Image URL" />
          <label className="label">Email </label>
          <input name='email' type="email" defaultValue={user.email} className="input w-full" placeholder='Enter Your logged email' />
          <label className="label">Description</label>
          <input name='description' type="text" className="input w-full" placeholder="Enter the description" />
       
         
          <button className="btn btn-neutral mt-4">Add Query</button>
        </form>
      </div>
    </div> */}
      <div className="card bg-base-100 w-full  shadow-2xl">
      <div className="card-body">
        <form onSubmit={handleform} className="fieldset">
          <label  className="label">Product Name </label>
          <input name='productName' type="text" className="input w-full" placeholder="products name" />
          <label className="label">Product Brand</label>
          <input name='productBrand' type="text" className="input w-full" placeholder="product Brand" />
          <label className="label">Image URL</label>
          <input name='image' type="url" className="input w-full" placeholder="image of URL" />
          <label className="label">Email</label>
          <input name='email' defaultValue={user.email} type="email" className="input w-full" placeholder="email" />
          <label className="label">Query TItle</label>
          <input name='querytitle' type="text" className="input w-full" placeholder="Query TItle" />
          <label className="label">Boycotting Reason</label>
          <input name='reason' type="text" className="input w-full" placeholder="the reason you don’t want this product" />
          <button className="btn btn-neutral mt-4">Add query</button>
        </form>
      </div>
    </div>
        </div>
    );
};

export default AddQueries;