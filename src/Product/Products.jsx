// import axios from "axios";
// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom"

// function Products(){

//     let param = useParams()
//   let id = param.id
//   console.log(param, "param")



// const [categories, setCategories] = useState([]);
//   const [foodItems, setFoodItems] = useState([]);

//   // Fetch categories on first load
//   useEffect(() => {
//     axios
//       .get("http://localhost:8080/api/categories")
//       .then((res) => {
//         console.log("Categories:", res.data);
//         setCategories(res.data);
//       })
//       .catch((err) => console.error("Error fetching categories", err));
//   }, []);

//   // Fetch food items by category ID
//   const handleCategoryClick = () => {
//     axios
//       .get(`http://localhost:8080/api/food
//         `)
//       .then((res) => {
//         console.log("Food item response:", res.data);

//         // 👇 Adjust this based on the response structure:
//         // If response looks like: { id, name, foodItems: [...] }
//         if (res.data.foodItems) {
//           setFoodItems(res.data.foodItems);
//         } else if (Array.isArray(res.data)) {
//           setFoodItems(res.data); // if it's already an array
//         } else {
//           console.warn("Unexpected data format:", res.data);
//           setFoodItems([]); // fallback
//         }
//       })
//       .catch((err) => console.error("Error fetching food items", err));
//   };


//     return(<>
//      <div className="w-full bg-white py-6 px-[15%]">
//       <h1 className="text-2xl font-extrabold text-gray-900 mb-6 tracking-wide">
//         What's on your mind?
//       </h1>

//       {/* Category Menu */}
//       <div className="overflow-x-auto scrollbar-hide">
//         <div className="flex w-max gap-10">
//           {categories.map((category) => (
//             <div
//               key={category.id}
//               onClick={() => handleCategoryClick(category.id)}
//               className="cursor-pointer flex flex-col items-center space-y-2 px-4 py-3 bg-white rounded-s-2xl transition duration-300 hover:scale-105"
//             >
//               <img
//                 src={category.imageUrl}
//                 alt={category.name}
//                 className="w-24 h-24 object-cover rounded-full border-2 border-gray-300"
//               />
//               <p className="text-sm font-semibold text-gray-800 text-center">
//                 {category.name}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Food Items Grid  */}
//       <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-6">
//         {Array.isArray(foodItems) && foodItems.map((item) => (
//           <div key={item.id} className="border p-4 rounded-lg shadow hover:shadow-md">
//             <img src={item.imageUrl} alt={item.name} className="w-full h-[250px] object-cover rounded-md mb-3 transition-transform duration-300 hover:scale-105" />
//             <h2 className="text-lg font-semibold">{item.name}</h2>
//             <p className="text-gray-600 text-sm">{item.description}</p>
//             <p className="mt-2 font-bold text-green-600">₹{item.price}</p>
//           </div>
//         ))}
//       </div>

//       <hr className="mt-6 border-gray-300" />

//     </div>
//     { (param.id == 4) ?<>
    
    
    
    
//     </>:<></>}
   
//     </>)
// }
// export default Products