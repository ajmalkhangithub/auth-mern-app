import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { handleError } from '../utils';

const Signup = () => {
  const [inputdata, setinput] = useState({
    name: "",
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
    const { name, email, password } = inputdata;
    if (!name || !email || !password) {
      return handleError('All fields are required');
    }
    try {
      const url = 'http://localhost:5000/auth/signup';
      const response = await fetch(url, {
        method: "POST",
        headers: {
          'Content-Type': "application/json"
        },
        body: JSON.stringify(inputdata)
      });
      const result = await response.json();
      console.log(result);
    } catch (error) {
      handleError(error);
    }
  };

  console.log(inputdata);

  return (
    <div>
      <div className='container'>
        <h1>Signup</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">Name</label>
            <input
              type="text"
              name='name'
              autoFocus
              placeholder='Enter your name'
              onChange={handlechange}
              value={inputdata.name}
            />
          </div>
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
          <button type='submit'>Signup</button>
          <span>Already have an account ? </span>
          <Link to='/login'>Login</Link>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Signup;
