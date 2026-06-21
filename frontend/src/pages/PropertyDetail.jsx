import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

export const PropertyDetail = () => {
    const { id } = useParams();
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSingleProperty = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/properties/${id}`);
                setProperty(response.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchSingleProperty();
    }, [id]);

    if (loading) return <div className="text-center py-20 text-xl font-semibold">Loading listing specifications...</div>;
    if (!property) return <div className="text-center py-20 text-xl text-red-500 font-semibold">Property listing not found.</div>;

    return (
        <div className="max-w-6xl mx-auto px-4 py-10 font-sans">
            <Link to="/properties" className="inline-block mb-6 text-blue-600 hover:underline font-medium">&larr; Back to Listings Feed</Link>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-xl overflow-hidden p-6 border border-gray-100">
                <div>
                    <img 
                        src={property.imageUrls?.[0] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'} 
                        alt={property.title} 
                        className="w-full h-[450px] object-cover rounded-xl shadow-inner"
                    />
                </div>
                <div className="flex flex-col justify-between">
                    <div>
                        <span className="inline-block bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                            {property.propertyType}
                        </span>
                        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight mb-2">{property.title}</h1>
                        <p className="text-gray-500 font-medium flex items-center mb-6">
                            <span className="mr-1">📍</span> {property.location?.city}, {property.location?.country}
                        </p>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Description</h3>
                        <p className="text-gray-600 leading-relaxed whitespace-pre-line">{property.description}</p>
                    </div>
                    <div className="border-t border-gray-100 pt-6 mt-6 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400 font-medium uppercase tracking-wider">Valuation Price</p>
                            <p className="text-4xl font-black text-emerald-600">${property.price?.toLocaleString()}</p>
                        </div>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-xl shadow-md transition-all transform hover:-translate-y-0.5">
                            Contact Agent
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};