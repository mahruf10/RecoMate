import React from 'react';
import { NavLink } from 'react-router-dom';

const Home = () => {
    return (
        <div>
<div className='flex gap-5 my-10'>
  <div
  className="hero h-72 relative overflow-hidden transition-transform duration-500 ease-in-out transform hover:scale-102"
  style={{
    backgroundImage:
      "url(https://furni.io/cdn/shop/files/Projekt_bez_nazwy_64.png?v=1755525538&width=1500)",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="hero-overlay"></div>

  <div className="hero-content  relative z-10 w-full flex justify-start items-center">
    <div className="max-w-md text-start">
      <h1 className="mb-5 text-3xl font-bold"> Furniture</h1>
      <p className="mb-5 font-mono">
     Buy Your premium moduler furnitures
      </p>
     <NavLink to={'/products/Furniture'}><button className="btn bg-white text-black">Shop Now</button> </NavLink> 
    </div>
  </div>
</div>

<div
  className="hero h-72 relative overflow-hidden transition-transform duration-500 ease-in-out transform hover:scale-102"
  style={{
    backgroundImage:
      "url(https://m.media-amazon.com/images/I/718yxonHN8L._UF894,1000_QL80_.jpg)",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="hero-overlay"></div>

  <div className="hero-content text-start relative z-10 w-full flex justify-start items-center">
    <div className="max-w-md  text-start">
      <h1 className="mb-5 text-3xl">
        BT 500 <br /> <span className="font-bold">Speakers</span>
      </h1>
      <p className="mb-5 font-serif">Fortable Wireless</p>
       <NavLink to={'/products/Gadgets'}><button className="btn bg-white text-black">Shop Now</button> </NavLink> 
    </div>
  </div>
</div>

 
<div
  className="hero h-72 relative overflow-hidden transition-transform duration-500 ease-in-out transform hover:scale-102"
  style={{
    backgroundImage:
     "url(https://i01.appmifile.com/webfile/globalimg/13/1055B225-6541-D47B-4EF2-E95E11E5B4F9.png)",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="hero-overlay"></div>

  <div className="hero-content text-start relative z-10  w-full flex justify-start items-center">
    <div className="max-w-md text-start">
      <h1 className="mb-5 text-3xl">
      Note 8 <br /> <span className="font-bold">Full Version</span>
      </h1>
   <p className="mb-5 font-light">Your life,Through your lens</p>
     <NavLink to={'/products/Phone'}><button className="btn bg-white text-black">Shop Now</button> </NavLink> 
    </div>
  </div>
</div>

        </div>
        <div className='text-center '> 
            <h2 className='text-3xl font-bold'>Our Products</h2>
        <p className='text-gray-400'>Add our products to weekly lineup</p>
        {/* name of each tab group should be unique */}
<div className="tabs tabs-box  justify-center my-8">
  <input type="radio" name="my_tabs_1" className="tab" aria-label="New Arrived" defaultChecked/>
  <div className='tab-content bg-base-100 border-base-300 p-6'>new arrived coming soon!</div>
  <input type="radio" name="my_tabs_1" className="tab" aria-label="Populer"  />
  <div className='tab-content bg-base-100 border-base-300 p-6'>populer site coming soon!</div>
  
</div>

        </div>
       
        </div>
        
    );
};

export default Home;