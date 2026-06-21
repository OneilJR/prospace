import React, { useState } from 'react';
import axios from 'axios';

export const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
       // Inside src/pages/Login.jsx -> Update handleSubmit try block:
try {
    const response = await axios.post('http://localhost:5000/api/auth/login', formData);
    localStorage.setItem('token', response.data.token);
    setMessage(`👋 Welcome back! Login successful.`);
    
    // 🌟 ADD THIS LINE TO REDIRECT AUTOMATICALLY:
    setTimeout(() => { window.location.href = '/dashboard'; }, 1000);
} catch (error) {
            setMessage(error.response?.data?.message || '❌ Invalid email or password.');
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Login to Your Account</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <label>Email:</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label>Password:</label>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} required style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
                </div>
                <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Login
                </button>
            </form>
            {message && <p style={{ marginTop: '15px', textAlign: 'center', fontWeight: 'bold' }}>{message}</p>}
        </div>
    );
};

//export default Login;