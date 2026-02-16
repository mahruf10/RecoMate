import React, { useContext } from 'react';
import { useLoaderData } from 'react-router-dom';
import { AuthContext } from '../components/Authentication/AuthProvider';

const RecommendationForMe = () => {
  const data = useLoaderData();
  const { user } = useContext(AuthContext);

  // Filter recommendations for logged-in user
  const myData = data.filter(item => item.userEmail === user.email);

  return (
    <div className="px-6 py-8 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">
        Your Recommendations
      </h1>

      {myData.length === 0 ? (
        <div className="text-center mt-20 text-gray-500">
          <p className="text-xl mb-2">No recommendations yet.</p>
          <p>Once you receive recommendations, they will appear here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {myData.map(item => (
            <div
              key={item._id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Product Image */}
              <div className="h-56 bg-gray-100 flex items-center justify-center overflow-hidden">
                <img
                  src={item.recom_productImage}
                  alt={item.recom_productName}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6">
                {/* Product & Query */}
                <h2 className="text-lg font-semibold text-gray-800 mb-1">
                  {item.recom_productName}
                </h2>
                <span className="text-sm text-gray-500 block mb-3">
                  Query: "{item.QueryTitle}"
                </span>

                {/* Recommendation */}
                <h3 className="text-md font-medium text-indigo-600 mb-2">
                  {item.recom_title}
                </h3>
                <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                  {item.recom_reason}
                </p>

                {/* Recommender Info */}
                <div className="flex justify-between items-center text-gray-500 text-xs mb-2">
                  <span>By: {item.RecommenderName || item.RecommenderEmail}</span>
                  <span>{item.currentTime}</span>
                </div>

                {/* Optional button */}
               
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecommendationForMe;
