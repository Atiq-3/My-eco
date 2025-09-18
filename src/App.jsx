// import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
// import { useEffect } from "react";
// import Navbar from "./Navbar/Navbar";
// import About from "./About/About"; // Footer
// import FoodMenuBar from "./MenuBar/FoodMenuBar";
// import SwiggyCorporate from "./Navbar/SwiggyCorporate";
// import Offers from "./Navbar/Offers";
// import Help from "./Navbar/Help";
// import SignIn from "./Navbar/SignIn";
// import Cart from "./Navbar/Cart";
// import LoginPage from "./Navbar/LoginPage";
// import Home from "./HomePage/Home";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Navbar/Navbar";
import SwiggyCorporate from "./Navbar/SwiggyCorporate";
import Offers from "./Navbar/Offers"
import Help from "./Navbar/Help";
import TopRestaurantChains from "./Toprestaurant/TopRestaurantChain";
import About from "./About/About";
import HomePage from "./HomePage/HomePage";
import Cart from "./Navbar/Cart";
import SignIn from "./Navbar/SignIn";
import LoginPage from "./Navbar/LoginPage";
import { CartProvider } from "./MenuBar/CartContext";
// import { CartProvider } from "./MenuBar/CartContext";
function App() {
  // const location = useLocation(); // Get current route path

  return (
      <>
      <BrowserRouter>
         <Navbar/>
         <CartProvider>
       <Routes>
             <Route path="/" element={<HomePage/>} />
           <Route path="/corporate" element={<SwiggyCorporate/>} />
           <Route path="/offers" element={<Offers/>} />
           <Route path="/help" element={<Help />} />
           <Route path="/signin" element={<SignIn/>} />
           <Route path="/loginpage" element={<LoginPage/>} />
           <Route path="/about" element={<About/>} />
            <Route path="/cart" element={<Cart/>} />

       </Routes>
           </CartProvider>
          <About/>
      </BrowserRouter>
      
      </>

  );
}



// <>
//   <Navbar />
  
//   <Routes>
//     {/* <Route path="/home" element={<Home/>} /> */}
//     <Route path="/foodmenubar" element={<FoodMenuBar />} />
//     <Route path="/corporate" element={<SwiggyCorporate />} />
//     <Route path="/offers" element={<Offers />} />
//     <Route path="/help" element={<Help />} />
//     <Route path="/signin" element={<SignIn />} />
//     <Route path="/loginpage" element={<LoginPage />} />
//     <Route path="/cart" element={<Cart />} />
   
//   </Routes>

//   {/* ✅ Show footer on all pages except /cart */}
//     {/* {location.pathname !== "/toprestaurants" && <TopRestaurantChains />} */}
//       {/* {location.pathname == "/toprestaurants" && <FoodMenuBar />} */}
//   {/* {location.pathname !== "/cart" && <About />} */}
// </>
// function App() {
//   return (
//     <BrowserRouter>
//       <Layout />
//     </BrowserRouter>
//   );
// }

export default App;
