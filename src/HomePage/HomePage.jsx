// import { Link, useNavigate } from "react-router-dom";
// import {
//   User,
//   ShoppingCart,
//   LifeBuoy,
//   CirclePercent,
//   Handshake
// } from "lucide-react";
// import { useEffect, useState } from "react";
// import LocationSelector from "../Navbar/LocationSelector ";
// import FoodMenuBar from "../MenuBar/FoodMenuBar";

// function HomePage () {
//      const [user, setUser] = useState();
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
//         <Link to="/home" className="flex items-center space-x-2">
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

//           <Link to="/home/corporate" className="flex items-center hover:text-orange-600">
//             <Handshake className="w-5 h-5 mr-1" />
//             Swiggy Corporate
//           </Link>

//           <Link to="/home/ffers" className="flex items-center hover:text-orange-600">
//             <CirclePercent className="w-5 h-5 mr-1" />
//             Offers
//           </Link>

//           <Link to="/home/help" className="flex items-center hover:text-orange-600">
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
//             <Link to="/home/loginpage" className="flex items-center hover:text-orange-600">
//               <User className="w-5 h-5 mr-1" />
//               Sign In
//             </Link>
//           )}

//           <Link to="/home/cart" className="flex items-center hover:text-orange-600">
//             <ShoppingCart className="w-5 h-5 mr-1" />
//             Cart
//           </Link>

//           <LocationSelector/>
//           <FoodMenuBar/>
//         </div>
//       </div>
//     </nav>
    
//   );
// }
// export default HomePage; 

import FoodMenuBar from "../MenuBar/FoodMenuBar";
import TopRestaurantChains from "../Toprestaurant/TopRestaurantChain";

function HomePage(){
    return(
        <>
          <FoodMenuBar/>
          {/* <TopRestaurantChains/> */}
        </>
    )
}
export default HomePage