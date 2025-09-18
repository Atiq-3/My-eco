import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import TopRestaurantChains from '../Toprestaurant/TopRestaurantChain';
import './Menu.css';
import {CartContext} from './CartContext';
// import { CartContext } from '../MenuBar/CartContext'; // ✅ for useContext



function FoodMenuBar() {
  const [categories, setCategories] = useState([]);
  console.log(categories,"categories");
  const [foodItems, setFoodItems] = useState([]);
   console.log(foodItems,"foodItems");
  const [loading, setLoading] = useState(false);

  const { addToCart } = useContext(CartContext); // ✅ Access addToCart from context

  // Fetch categories once
  useEffect(() => {
    axios
      .get("http://localhost:8080/category/categories")
      .then((res) => {
        setCategories(res.data);
      })
      .catch((err) => console.error("Error fetching category", err));
  }, []);

  // Handle category click
  const handleCategoryClick = (categoryId) => {
    setFoodItems([]);
    setLoading(true);

    axios
      .get(`http://localhost:8080/api/categories/${categoryId}`)
      .then((res) => {
        if (Array.isArray(res.data)) {
          setFoodItems(res.data);
        } else {
          setFoodItems([]);
        }
      })
      .catch((err) => {
        console.error("Error fetching food items", err);
        setFoodItems([]);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="w-full bg-white py-6 px-[15%]">
      <h1 className="text-2xl font-extrabold text-gray-900 mb-6 tracking-wide">
        What's on your mind?
      </h1>

      {/* Category scroll menu */}
      <div className="overflow-x-auto scrollbar-hide mb-8">
        <div className="flex w-max gap-10">
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className="cursor-pointer flex flex-col items-center space-y-2 px-4 py-3 bg-white rounded-s-2xl transition duration-300 hover:scale-105"
            >
              <img
                src={category.imageUrl}
                alt={category.name}
                className="w-24 h-24 object-cover rounded-full border-2 border-gray-300"
              />
              <p className="text-sm font-semibold text-gray-800 text-center">
                {category.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Food items */}
      {loading ? (
        <p className="text-center text-gray-500">Loading items...</p>
      ) : foodItems.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-10">
          {foodItems.map((item) => (
            <div key={item.id} className="border p-4 rounded-lg shadow hover:shadow-md">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-full h-[250px] object-cover rounded-md mb-3 transition-transform duration-300 hover:scale-105"
              />
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p className="text-gray-600 text-sm">{item.description}</p>
              <p className="mt-2 font-bold text-green-600">₹{item.price}</p>

              <button
                onClick={() => addToCart(item)}
                className="mt-2 bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg shadow-sm transition duration-200 text-sm whitespace-nowrap"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mb-10">
          Please select a category to see items.
        </p>
      )}

      <TopRestaurantChains />
      <hr className="mt-6 border-gray-300" />
    </div>
  );
}

export default FoodMenuBar;
