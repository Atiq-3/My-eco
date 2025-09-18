// import {
//   User,
//   ShoppingCart,
//   LifeBuoy,
//   CirclePercent,
//   Handshake
// } from "lucide-react";
// import LocationSelector from "./LocationSelector ";
// import { Link } from "react-router-dom";


// function Navbar() {
//   return (
//     <nav className="bg-white shadow-md">
//       <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        

//         <Link to="/" className="flex items-center space-x-2 text-decoration-none">
//           <img src="/image/images.jpg" className="h-10" alt="Swiggy Logo" />
//           <span className="text-2xl font-bold text-black">Swiggy</span>
//         </Link>

//         {/* Logo Section */}
     

//         {/* <a href="#" className="flex items-center space-x-3">
//           <img src="/image/images.jpg" className="h-10" alt="Swiggy Logo" />
//           <span className="text-2xl font-bold text-black">Swiggy</span>
//         </a> */}

//         {/* Search Bar */}
//         <div className="flex-1 mx-6 max-w-xl w-full hidden md:block">
//           <input
//             type="text"
//             placeholder="Search for restaurants or food"
//             className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
//           />
//         </div>

//         {/* Right Side Menu */}
//         <div className="flex flex-wrap gap-6 text-black text-sm font-bold items-center justify-end">


//                 <Link to="/corporate" className="flex items-center hover:text-orange-600">
//   <Handshake className="w-5 h-5 mr-1" />
//   Swiggy Corporate
// </Link>

// <Link to="/offers" className="flex items-center hover:text-orange-600">
//   <CirclePercent className="w-5 h-5 mr-1" />
//   Offers
// </Link>

// <Link to="/help" className="flex items-center hover:text-orange-600">
//   <LifeBuoy className="w-5 h-5 mr-1" />
//   Help
// </Link>

// <Link to="/signin" className="flex items-center hover:text-orange-600">
//   <User className="w-5 h-5 mr-1" />
//   Sign In
// </Link>

// <Link to="/cart" className="flex items-center hover:text-orange-600">
//   <ShoppingCart className="w-5 h-5 mr-1" />
//   Cart
// </Link>

// {/* <Link to="/top-restaurants" className="...">Top Restaurants</Link> */}
           




// {/*   
//               <Link to="/Swiggy Corporate" className="flex items-center hover:text-orange-600">
//                    <Handshake className="w-5 h-5 mr-1" />
//                     Swiggy Corporate
//               </Link>
//    */}
     
//           {/* <a href="#" className="flex items-center hover:text-orange-600">
//             <Handshake className="w-5 h-5 mr-1" />
//             Swiggy Corporate
//           </a> */}


//             {/* <Link to="/Offers" className="flex items-center hover:text-orange-600">
//                    <Handshake className="w-5 h-5 mr-1" />
//                     Offers
//               </Link> */}
  

//           {/* <a href="#" className="flex items-center hover:text-orange-600">
//             <CirclePercent className="w-5 h-5 mr-1" />
//             Offers
//             {/* <span className="text-xs bg-orange-600 text-white px-1 py-0.5 rounded-sm ml-1">
//               NEW
//             </span> */}
//           {/* </a> */} 
// {/* 
//            <Link to="/Help" className="flex items-center hover:text-orange-600">
//                    <Handshake className="w-5 h-5 mr-1" />
//                     Help
//               </Link> */}

//           {/* <a href="#" className="flex items-center hover:text-orange-600">
//             <LifeBuoy className="w-5 h-5 mr-1" />
//             Help
//           </a> */}
// {/* 
//               <Link to="/Sign In" className="flex items-center hover:text-orange-600">
//                    <Handshake className="w-5 h-5 mr-1" />
//                     Sign In
//               </Link> */}


//           {/* <a href="#" className="flex items-center hover:text-orange-600">
//             <User className="w-5 h-5 mr-1" />
//             Sign In
//           </a> */}

            
//               {/* <Link to="/Cart" className="flex items-center hover:text-orange-600">
//                    <Handshake className="w-5 h-5 mr-1" />
//                     Cart
//               </Link> */}

//           {/* <a href="#" className="flex items-center hover:text-orange-600">
//             <ShoppingCart className="w-5 h-5 mr-1" />
//             Cart
//           </a> */}

//           <LocationSelector/>

//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;
// import {
//   User,
//   ShoppingCart,
//   LifeBuoy,
//   CirclePercent,
//   Handshake
// } from "lucide-react";

// import LocationSelector from "./LocationSelector ";
// import { Link, useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";

// function Navbar() {
//   const [user, setUser] = useState();
//    console.log(user,"userrrrrrrrr");
//   const navigate = useNavigate();

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser();
//     navigate("/loginpage");
//   };

//   return (
//     <nav className="bg-white shadow-md">
//       <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">

//         {/* Logo */}
//         <Link to="/" className="flex items-center space-x-2">
//           <img src="/image/images.jpg" className="h-10" alt="Swiggy Logo" />
//           <span className="text-2xl font-bold text-black">Swiggy</span>
//         </Link>

//         {/* Search Bar */}
//         <div className="flex-1 mx-6 max-w-xl w-full hidden md:block">
//           <input
//             type="text"
//             placeholder="Search for restaurants or food"
//             className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
//           />
//         </div>

//         {/* Right Side Icons */}
//         <div className="flex flex-wrap gap-6 text-black text-sm font-bold items-center justify-end">

//           <Link to="/corporate" className="flex items-center hover:text-orange-600">
//             <Handshake className="w-5 h-5 mr-1" />
//             Swiggy Corporate
//           </Link>

//           <Link to="/offers" className="flex items-center hover:text-orange-600">
//             <CirclePercent className="w-5 h-5 mr-1" />
//             Offers
//           </Link>

//           <Link to="/help" className="flex items-center hover:text-orange-600">
//             <LifeBuoy className="w-5 h-5 mr-1" />
//             Help
//           </Link>

//           {/* ✅ User Icon or Login */}
//           {user?.email ? (
//             <div className="relative group">
//               <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white cursor-pointer">
//                 {user.email.charAt(0).toUpperCase()}
//               </div>
//               <div className="absolute right-0 mt-2 w-28 bg-white border shadow-lg rounded-md hidden group-hover:block z-10">
//                 <button
//                   onClick={handleLogout}
//                   className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
//                 >
//                   Logout
//                 </button>
               
//               </div>
//             </div>
//           ) : (
//             <Link to="/signin" className="flex items-center hover:text-orange-600">
//               <User className="w-5 h-5 mr-1" />
//               Sign In
//             </Link>
//           )}

//           <Link to="/cart" className="flex items-center hover:text-orange-600">
//             <ShoppingCart className="w-5 h-5 mr-1" />
//             Cart
//           </Link>

//           <LocationSelector />
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;



import {
  User,
  ShoppingCart,
  LifeBuoy,
  CirclePercent,
  Handshake
} from "lucide-react";

import LocationSelector from "./LocationSelector ";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const [user, setUser] = useState(null);
  console.log(user, "userrrrrrrrr");
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Error parsing user data:", error);
        localStorage.removeItem("user"); // Remove corrupted data
      }
    }
  }, []);

  // Listen for storage changes (when user logs in from another tab/window)
  useEffect(() => {
    const handleStorageChange = () => {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (error) {
          console.error("Error parsing user data:", error);
        }
      } else {
        setUser(null);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/loginpage");
  };

  // Get user display info
  const getUserDisplayInfo = () => {
    if (!user) return null;
    
    // Try different possible field names from your backend
    const email = user.email || user.userEmail || user.mail;
    const name = user.name || user.userName || user.fullName;
    
    return {
      email,
      name,
      displayName: name || email,
      initial: (name || email)?.charAt(0).toUpperCase() || 'U'
    };
  };

  const userInfo = getUserDisplayInfo();

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">

        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img src="/image/images.jpg" className="h-10" alt="Swiggy Logo" />
          <span className="text-2xl font-bold text-black">Swiggy</span>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 mx-6 max-w-xl w-full hidden md:block">
          <input
            type="text"
            placeholder="Search for restaurants or food"
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Right Side Icons */}
        <div className="flex flex-wrap gap-6 text-black text-sm font-bold items-center justify-end">

          <Link to="/corporate" className="flex items-center hover:text-orange-600">
            <Handshake className="w-5 h-5 mr-1" />
            Swiggy Corporate
          </Link>

          <Link to="/offers" className="flex items-center hover:text-orange-600">
            <CirclePercent className="w-5 h-5 mr-1" />
            Offers
          </Link>

          <Link to="/help" className="flex items-center hover:text-orange-600">
            <LifeBuoy className="w-5 h-5 mr-1" />
            Help
          </Link>

          {/* ✅ User Avatar or Login */}
          {user && userInfo ? (
            <div className="relative group">
              {/* User Avatar */}
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white cursor-pointer hover:shadow-lg transition-shadow">
                <span className="font-bold text-lg">
                  {userInfo.initial}
                </span>
              </div>
              
              {/* Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-48 bg-white border shadow-lg rounded-md hidden group-hover:block z-10">
                <div className="px-4 py-2 border-b bg-gray-50">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {userInfo.displayName}
                  </p>
                  {userInfo.email && (
                    <p className="text-xs text-gray-500 truncate">
                      {userInfo.email}
                    </p>
                  )}
                </div>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-red-600 hover:text-red-700"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <Link to="/signin" className="flex items-center hover:text-orange-600">
              <User className="w-5 h-5 mr-1" />
              Sign In
            </Link>
          )}

          <Link to="/cart" className="flex items-center hover:text-orange-600">
            <ShoppingCart className="w-5 h-5 mr-1" />
            Cart
          </Link>

          <LocationSelector />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
