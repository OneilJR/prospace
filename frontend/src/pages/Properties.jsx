import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export const Properties = () => {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const response = await axiosDefault.get('http://localhost:5000/api/properties');
                setProperties(response.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchAllData();
    }, []);

    if (loading) return <div className="text-center py-20 text-xl font-medium text-gray-500">Loading catalog feed...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-10 font-sans">
            <h2 className="text-3xl font-black text-gray-900 text-center mb-2">Available Real Estate Matrix</h2>
            <p className="text-gray-500 text-center mb-10 font-medium">Click on any structure array card asset below to evaluate specific listing metrics.</p>
            
            {properties.length === 0 ? (
                <div className="text-center bg-gray-50 rounded-2xl p-10 border border-dashed border-gray-200">
                    <p className="text-gray-500 font-semibold">No assets found in MongoDB Atlas. Navigate to Dashboard terminal to publish assets.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {properties.map((item) => (
                        <div key={item._id} className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between">
                            <div>
                                <div className="relative">
                                    <img 
                                        src={item.imageUrls?.[0] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'} 
                                        alt={item.title} 
                                        className="w-full h-56 object-cover"
                                    />
                                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-bold px-2.5 py-1 rounded-md shadow-sm">
                                        {item.propertyType}
                                    </span>
                                </div>
                                <div className="p-5">
                                    <h3 className="font-extrabold text-xl text-gray-900 tracking-tight mb-1 truncate">{item.title}</h3>
                                    <p className="text-gray-400 text-sm font-semibold mb-3">📍 {item.location?.city}, {item.location?.country}</p>
                                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-4">{item.description}</p>
                                </div>
                            </div>
                            <div className="p-5 pt-0 border-t border-gray-50 mt-auto flex items-center justify-between">
                                <span className="text-2xl font-black text-emerald-600">${item.price?.toLocaleString()}</span>
                                <Link to={`/properties/${item._id}`} className="bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs px-4 py-2.5 rounded-lg tracking-wider uppercase shadow-sm transition-colors">
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};