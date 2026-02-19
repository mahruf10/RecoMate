import React, { useContext, useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import { AuthContext } from '../components/Authentication/AuthProvider';
import { MdDeleteForever } from "react-icons/md";
import axios from 'axios';

const MyRecommendation = () => {
  const data = useLoaderData();
  const { user } = useContext(AuthContext);

  const [finalData, setFinalData] = useState(data);

  // Normal filter without lowercase
  const filterData = finalData.filter(
    item => item.RecommenderEmail === user.email
  );

  const handleDelete = (id) => {
    axios.delete(`https://products-server-7wlabrzng-md-mahrufs-projects.vercel.app/recommendations/${id}`)
      .then(res => {
        if (res.data.deletedCount > 0) {
          const remaining = finalData.filter(item => item._id !== id);
          setFinalData(remaining);
        }
      })
      .catch(err => console.error("Delete failed", err));
  };

  return (
    <div className="px-6 py-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Recommendations You Made
      </h1>

      {filterData.length === 0 ? (
        <div className="text-center mt-20 text-gray-500">
          <p className="text-xl mb-2">No recommendations yet.</p>
          <p>Once you recommend a product, it will appear here.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-gray-50 rounded-lg shadow-md">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-4">Query Title</th>
                <th className="py-3 px-4">Recommendation Title</th>
                <th className="py-3 px-4">Reason</th>
                <th className="py-3 px-4">Recommended To</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {filterData.map((item, index) => (
                <tr
                  key={item._id}
                  className="hover:bg-gray-100 border-b transition-colors"
                >
                  <td className="py-3 px-4 text-gray-700">{index + 1}</td>

                  {/* Product Name with Image */}
                  <td className="py-3 px-4 flex items-center gap-2">
                    <img
                      src={item.recom_productImage}
                      alt={item.recom_productName}
                      className="w-12 h-12 object-contain rounded-md bg-gray-100 p-1"
                    />
                    <span className="font-medium text-gray-700">{item.recom_productName}</span>
                  </td>

                  <td className="py-3 px-4 text-gray-700">{item.QueryTitle}</td>
                  <td className="py-3 px-4 font-semibold text-indigo-600">{item.recom_title}</td>
                  <td className="py-3 px-4 text-gray-700 ">{item.recom_reason}</td>
                  <td className="py-3 px-4 text-gray-700">{item.userEmail}</td>
                  <td className="py-3 px-4 text-gray-700">{item.currentTime}</td>
                  <td className="py-3 px-4  text-center">
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="flex items-center justify-center text-red-500 hover:text-red-700"
                      title="Delete Recommendation"
                    >
                      <MdDeleteForever size={22} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyRecommendation;
