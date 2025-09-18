// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// function SignIn() {
//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//     number: ''
//   });

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleRegister = () => {
//     axios.post('http://localhost:8080/login/saveLoginData', formData)
//       .then((res) => {
//         console.log('Register success:', res.data);
//         // navigate('/sigin');
//         // Optional: clear form or show success
//       })
//       .catch((err) => {
//         console.error('Register failed:', err);
//       });
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r bg-slate-100">
//       <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
//         <h2 className="text-2xl font-bold text-center mb-6 text-gray-700">Create Account</h2>

//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={formData.email}
//           onChange={handleChange}
//           className="w-full p-3 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
//         />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={handleChange}
//           className="w-full p-3 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
//         />

//         <input
//           type="number"
//           name="number"
//           placeholder="Phone Number"
//           value={formData.number}
//           onChange={handleChange}
//           className="w-full p-3 border border-gray-300 rounded-md mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
//         />

//         <button
//           onClick={handleRegister}
//           className="w-full bg-green-500 text-white py-3 rounded-md hover:bg-green-600 transition-colors"
//         >
//           Register
//         </button>
//         <p className="text-center text-sm text-gray-600 mt-4">
//            Already registered?{" "}
//            <span
//             onClick={() => navigate('/loginpage')}
//             className="text-blue-600 hover:underline cursor-pointer"
//            >
//             Login
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default SignIn;

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function SignIn() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    number: ''
  });
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    if (!formData.email || !formData.password || !formData.number) {
      alert('Please fill in all fields');
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      alert('Please enter a valid email');
      return false;
    }
    if (formData.password.length < 6) {
      alert('Password must be at least 6 characters');
      return false;
    }
    return true;
  };

  const handleRegister = () => {
    if (!validateForm()) return;

    setLoading(true);
    axios.post('http://localhost:8080/login/saveLoginData', formData)
      .then((res) => {
        console.log('Register success:', res.data);
        alert('Registration successful! Please login with your credentials.');
        // Clear form
        setFormData({ email: '', password: '', number: '' });
        // Navigate to login page
        navigate('/loginpage');
      })
      .catch((err) => {
        console.error('Register failed:', err);
        alert('Registration failed. Please try again.');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r bg-slate-100">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-700">Create Account</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          disabled={loading}
        />

        <input
          type="password"
          name="password"
          placeholder="Password (min 6 characters)"
          value={formData.password}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          disabled={loading}
        />

        <input
          type="tel"
          name="number"
          placeholder="Phone Number"
          value={formData.number}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 rounded-md mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
          disabled={loading}
        />

        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full bg-green-500 text-white py-3 rounded-md hover:bg-green-600 transition-colors disabled:bg-gray-400"
        >
          {loading ? 'Registering...' : 'Register'}
        </button>
        
        <p className="text-center text-sm text-gray-600 mt-4">
           Already registered?{" "}
           <span
            onClick={() => navigate('/loginpage')}
            className="text-blue-600 hover:underline cursor-pointer"
           >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default SignIn;