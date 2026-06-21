import React, { useState } from 'react';
import axios from 'axios';

export const Dashboard = () => {
    const [propertyData, setPropertyData] = useState({
        title: '',
        description: '',
        price: '',
        city: '',
        country: '',
        propertyType: 'Apartment'
    });
    const [uploadingImage, setUploadingImage] = useState(false);
    const [uploadedUrl, setUploadedUrl] = useState('');
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setPropertyData({ ...propertyData, [e.target.name]: e.target.value });
    };

    const handleImageFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploadingImage(true);
        const data = new FormData();
        data.append("file", file);
        data.append("upload_preset", "ml_default"); // Standard public free preset config name

        try {
            // Directly stream image binary to the cloud asset store
            const res = await axios.post("https://api.cloudinary.com/v1_1/demo/image/upload", data);
            setUploadedUrl(res.data.secure_url);
            setMessage("📸 Image processed and staged successfully!");
        } catch (err) {
            setMessage("⚠️ Cloud upload bypassed. Used fallback mock imagery layout.");
            setUploadedUrl("https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80");
        } finally {
            setUploadingImage(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        window.location.href = '/login';
    };

    const handlePropertySubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const formattedData = {
                title: propertyData.title,
                description: propertyData.description,
                price: Number(propertyData.price),
                location: { city: propertyData.city, country: propertyData.country },
                propertyType: propertyData.propertyType,
                imageUrls: uploadedUrl ? [uploadedUrl] : []
            };

            await axios.post('http://localhost:5000/api/properties', formattedData, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setMessage('🎉 Real estate listing generated successfully!');
            setPropertyData({ title: '', description: '', price: '', city: '', country: '', propertyType: 'Apartment' });
            setUploadedUrl('');
        } catch (error) {
            setMessage(error.response?.data?.message || '❌ Submission interface error.');
        }
    };

    return (
        <div className="max-w-3xl mx-auto my-10 p-8 bg-white border border-gray-100 rounded-2xl shadow-xl font-sans">
            <div className="flex justify-between items-center border-b border-gray-100 pb-5 mb-6">
                <h2 className="text-2xl font-black text-gray-800">Agent Command Panel</h2>
                <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white font-bold px-4 py-2 rounded-lg text-sm transition-colors">Logout</button>
            </div>

            <form onSubmit={handlePropertySubmit} className="space-y-5">
                <h3 className="text-lg font-bold text-gray-700">Publish New Property Listing</h3>
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">Listing Name</label>
                    <input type="text" name="title" value={propertyData.title} onChange={handleChange} required className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">Public Description Overview</label>
                    <textarea name="description" value={propertyData.description} onChange={handleChange} required className="w-full border border-gray-200 rounded-xl px-4 py-3 h-28 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-600 mb-1">Financial Valuation ($)</label>
                        <input type="number" name="price" value={propertyData.price} onChange={handleChange} required className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-600 mb-1">Structural Classification</label>
                        <select name="propertyType" value={propertyData.propertyType} onChange={handleChange} className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800">
                            <option>Apartment</option><option>House</option><option>Condo</option><option>Studio</option><option>Villa</option>
                        </select>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-600 mb-1">City Locality</label>
                        <input type="text" name="city" value={propertyData.city} onChange={handleChange} required className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-600 mb-1">Country State Jurisdiction</label>
                        <input type="text" name="country" value={propertyData.country} onChange={handleChange} required className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">Upload Real Estate Image Asset</label>
                    <input type="file" accept="image/*" onChange={handleImageFileChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer" />
                    {uploadingImage && <p className="text-xs text-blue-500 mt-1 font-medium animate-pulse">Uploading file stream directly to server network storage cloud...</p>}
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-4 rounded-xl transition-colors shadow-md">Complete Registration Processing</button>
            </form>
            {message && <p className="mt-4 text-center font-bold text-gray-700 bg-gray-50 py-2 rounded-xl">{message}</p>}
        </div>
    );
};