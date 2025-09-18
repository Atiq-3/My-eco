// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// function LoginPage() {
//   const [loginData, setLoginData] = useState({
//     email: '',
//     password: ''
//   });

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setLoginData({
//       ...loginData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleLogin = () => {
//   axios.post('http://localhost:8080/login/validateLogins', loginData)
//   .then(res => {
//     if (res.data) {
//       localStorage.setItem("user", JSON.stringify(res.data));
//       // window.location.reload(); // optional
//       navigate("/");
//     } else {
//       alert("Invalid credentials");
//     }
//   })
//   .catch(err => {
//     console.error("Login failed", err);
//     alert("Login error");
//   });
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-white">
//       <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8 border border-gray-200">
//         <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Log In</h2>

//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={loginData.email}
//           onChange={handleChange}
//           className="w-full p-3 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
//         />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={loginData.password}
//           onChange={handleChange}
//           className="w-full p-3 border border-gray-300 rounded-md mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
//         />

//         <button
//           onClick={handleLogin}
//           className="w-full bg-blue-500 text-white py-3 rounded-md hover:bg-blue-600 transition-colors"
//         >
//           Log In
//         </button>
//       </div>
//     </div>
//   );
// }

// export default LoginPage;

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    if (!loginData.email || !loginData.password) {
      alert('Please fill in all fields');
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(loginData.email)) {
      alert('Please enter a valid email');
      return false;
    }
    return true;
  };

  const handleLogin = () => {
    if (!validateForm()) return;

    setLoading(true);
    axios.post('http://localhost:8080/login/validateLogins', loginData)
      .then(res => {
        if (res.data) {
          // Store user data
          localStorage.setItem("user", JSON.stringify(res.data));
          console.log('Login successful:', res.data);
          
          // Force a page refresh to update the Navbar
          // You can use either of these approaches:
          
          // Option 1: Navigate and refresh
          navigate("/");
          window.location.reload();
          
          // Option 2: Just navigate (if your Navbar useEffect works properly)
          // navigate("/");
          
        } else {
          alert("Invalid credentials. Please check your email and password.");
        }
      })
      .catch(err => {
        console.error("Login failed", err);
        alert("Login error. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8 border border-gray-200">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Log In</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={loginData.email}
          onChange={handleChange}
          onKeyPress={handleKeyPress}
          className="w-full p-3 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          disabled={loading}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={loginData.password}
          onChange={handleChange}
          onKeyPress={handleKeyPress}
          className="w-full p-3 border border-gray-300 rounded-md mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
          disabled={loading}
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-blue-500 text-white py-3 rounded-md hover:bg-blue-600 transition-colors disabled:bg-gray-400"
        >
          {loading ? 'Logging in...' : 'Log In'}
        </button>

        <p className="text-center text-sm text-gray-600 mt-4">
          Don't have an account?{" "}
          <span
            onClick={() => navigate('/signin')}
            className="text-blue-600 hover:underline cursor-pointer"
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;