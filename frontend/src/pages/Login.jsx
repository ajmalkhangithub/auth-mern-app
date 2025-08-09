import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { handleError } from '../utils';

const Login = () => {
  const navigate = useNavigate();

  const [inputdata, setinput] = useState({
    email: "",
    password: ""
  });

  const handlechange = (e) => {
    setinput({
      ...inputdata,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = inputdata;
    if (!email || !password) {
      return handleError('All fields are required');
    }
    try {
      const url = 'http://localhost:5000/auth/login'; // backend ka login route
      const response = await fetch(url, {
        method: "POST",
        headers: {
          'Content-Type': "application/json"
        },
        body: JSON.stringify(inputdata)
      });
      const result = await response.json();

      if (result.error) {
        return handleError(result.error); // backend ka error message
      }

      console.log("Login success:", result);

      // Agar token aata hai to localStorage me save karein
      if (result.token) {
        localStorage.setItem("token", result.token);
      }

      // Redirect dashboard ya home page
      navigate('/dashboard');

    } catch (error) {
      handleError(error.message);
    }
  };

  return (
    <div>
      <div className='container'>
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name='email'
              onChange={handlechange}
              placeholder='Enter email'
              value={inputdata.email}
            />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name='password'
              placeholder='Enter your password'
              onChange={handlechange}
              value={inputdata.password}
            />
          </div>
          <button type='submit'>Login</button>
          <span>Don't have an account? </span>
          <Link to='/signup'>Signup</Link>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Login;
