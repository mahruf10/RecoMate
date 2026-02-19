import React, { useContext, useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../components/Authentication/AuthProvider';
import axios from 'axios';

const MyQueries = () => {
  const { user, loading } = useContext(AuthContext);
  const [queries, setQueries] = useState([]);
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  // Redirect if not logged in
  useEffect(() => {
    if (!loading && !user?.email) {
      navigate('/');
    }
  }, [loading, user, navigate]);
  const handleupdate=()=>{
    alert('update coming soon!!!!')
  }

  // Fetch queries when user email exists
  useEffect(() => {
    if (!user?.email) return;

    fetch(`https://products-server-7wlabrzng-md-mahrufs-projects.vercel.app/queries?email=${user.email}`)
      .then(res => res.json())
      .then(data => {
        setQueries(data);
        setMessage(data.length === 0 ? 'There are no queries. Please add some queries.' : null);
      })
      .catch(() => {
        setMessage('Failed to load queries. Please try again.');
      });
  }, [user?.email]);

  // Delete query
  const handleDelete = (id) => {
    axios.delete(`https://products-server-7wlabrzng-md-mahrufs-projects.vercel.app/queries/${id}`)
      .then(res => {
        if (res.data.deletedCount > 0) {
          setQueries(prev => prev.filter(item => item._id !== id));
        }
      })
      .catch(err => console.error('Failed to delete:', err));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <span className="loading loading-dots loading-xl"></span>
      </div>
    );
  }

  return (
    <div className="px-4">
      {/* HERO SECTION */}
      <div className="hero min-h-[70vh] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl">
        <div className="hero-overlay bg-opacity-30 rounded-xl"></div>
        <div className="hero-content text-center text-neutral-content">
          <div className="max-w-2xl">
            <h1 className="mb-6 text-4xl md:text-5xl font-bold">
              Ask Questions, Get Better Answers
            </h1>
            <p className="mb-8 text-lg opacity-90">
              Share your queries with the community and get helpful recommendations.
            </p>
            <button onClick={() => navigate('/addQueries')} className="btn btn-primary btn-lg">
              Add Query
            </button>
          </div>
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div className="my-10">
        <h2 className="text-3xl font-bold text-center mb-8">My Queries</h2>

        {/* EMPTY MESSAGE */}
        {message && (
          <div className="text-center mb-10">
            <p className="text-xl text-gray-500 mb-4">{message}</p>
            <button onClick={() => navigate('/addQueries')} className="btn btn-primary">
              Add Your First Query
            </button>
          </div>
        )}

        {/* QUERY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {queries.map(item => (
            <div key={item._id} className="card bg-base-100 shadow-md hover:shadow-lg transition-all max-w-sm mx-auto">
              <figure className="h-36 overflow-hidden">
                <img src={item.image} alt={item.productName} className="w-full h-full object-contain" />
              </figure>
              <div className="card-body p-4">
                <h2 className="card-title text-lg">{item.productName}</h2>
                <span className="badge badge-outline badge-secondary w-fit">{item.productBrand}</span>
                <h3 className="mt-2 font-semibold text-gray-700">{item.querytitle}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">{item.reason}</p>
                <p className="mt-2 text-xs text-gray-400">Posted on {item.createdAt}</p>
                <div className="card-actions justify-between mt-4">
                  <NavLink to={`/query/${item._id}`}>
                    <button className="btn btn-sm btn-primary">View</button>
                  </NavLink>
                  <button onClick={handleupdate} className="btn btn-sm btn-outline btn-info">Update</button>
                  <button onClick={() => handleDelete(item._id)} className="btn btn-sm btn-outline btn-error">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyQueries;
