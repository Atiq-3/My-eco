import React, { useEffect, useState } from 'react';
import axios from 'axios';

function TopRestaurantChains() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/restaurant/chains")
      .then(res => setRestaurants(res.data))
      .catch(err => console.error("Error fetching restaurants:", err));
  }, []);

  if (restaurants.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        Loading top restaurants...
      </div>
    );
  }

  return (
    <div>
      {/* ✅ Heading is now here */}
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Restaurant Chains</h2>

      {/* Cards */}
      <div className="flex flex-wrap -mx-3">
        {restaurants.map((chains) => (
          <div key={chains.id} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 px-3 mb-6">
            <div className="bg-white p-4 rounded-lg shadow transition-all duration-300 hover:shadow-[0_4px_20px_rgba(255,115,0,0.5)] hover:scale-105 h-full">
              <img
                src={chains.imageUrl}
                alt={chains.name}
                className="w-full h-[200px] object-cover rounded-md mb-3"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/default-image.jpg';
                }}
              />
              <h3 className="text-lg font-semibold">{chains.name}</h3>
              <p className="text-gray-500 text-sm">{chains.foodDescription}</p>
              <p className="mt-1 text-sm">
                ⭐ {chains.rating} | ⏱ {chains.deliveryTime}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TopRestaurantChains;




//  INSERT INTO swiggy_db.food_item (name, description, price, image_url) VALUES
//  ('Margherita', 'Classic cheese pizza with rich tomato sauce and mozzarella.', 199.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266179/margherita-pizza-22-2_wm2glj.jpg'),
//  ('Farmhouse', 'Loaded with fresh veggies like capsicum, onion, and tomato.', 249.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266171/010b29da595df93d828ca0dca935821a_wwubhn.avif'),
//  ('Peppy Paneer', 'Cottage cheese with crunchy capsicum and spicy red paprika.', 269.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266182/peppy-paneer_vuqqkt.jpg'),
//  ('Mexican Green Wave', 'Loaded with jalapeños, capsicum, tomato and crunchy onions.', 289.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266179/images_ek1vzh.jpg'),
//  ('Deluxe Veggie', 'Onion, capsicum, mushroom, corn and paneer in one pizza.', 299.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266173/33333333333_xxbuvs.jpg'),
//  ('Veg Extravaganza', 'Black olives, onion, capsicum, corn, tomato, jalapeños and extra cheese.', 329.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266173/a421a875-7c97-4dab-a693-d53ec77417c1_twjuch.avif'),
//  ('Cheese n Corn', 'Sweet corn and extra cheese for a simple delight.', 219.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266582/maxresdefault_qm1xvc.jpg'),
//  ('Paneer Makhani', 'Indian-style paneer with buttery makhani sauce.', 279.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266182/peppy-paneer_vuqqkt.jpg'),
//  ('Indi Tandoori Paneer', 'Spicy paneer tikka with capsicum and red paprika.', 309.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266180/Paneer-tikka-pizza-recipe-4.jpg_adx3sl.webp'),
//  ('Classic Veggie', 'Simple and fresh with onion and capsicum.', 199.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266173/a421a875-7c97-4dab-a693-d53ec77417c1_twjuch.avif'),
//  ('Chicken Golden Delight', 'Barbeque chicken with cheese and golden corn.', 319.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266178/images_1_pjapva.jpg'),
//  ('Non Veg Supreme', 'Chicken tikka, chicken keema, and more on one pizza.', 359.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266178/image52-1_uw3hug.png'),
//  ('Pepper Barbecue Chicken', 'Barbecue-flavored chicken with cheese.', 299.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266175/fc5d195e99fe948538555225de9af2a3_yazt6i.jpg'),
//  ('Peri-Peri Chicken', 'Spicy peri-peri chicken with onion and capsicum.', 319.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266190/zyxwcde08f671_prscw1.jpg'),
//  ('Chicken Dominator', 'Loaded with 5 chicken toppings and extra cheese.', 369.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266170/1_Pizza-Hut-Hot-Honey-Pepperoni-Feast-Pizza_fnuux4.webp'),
//  ('Chicken Sausage', 'Juicy chicken sausages with cheese and sauce.', 289.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266171/9j925zalp4o01_ndnez7.jpg'),
//  ('Pepperoni Feast', 'Classic American pepperoni with extra cheese.', 349.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266171/83cc07f2-9ae3-4bbd-a303-1c26d87a2bbc_ae0da352-da9d-4942-a23b-332e554b03c9_rhual5.avif'),
//  ('Keema Do Pyaza', 'Minced mutton with onion and spicy masala.', 379.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266174/chicken-keema-do-pyaza_oidakf.jpg'),
//  ('Paneer Delight', 'Grilled paneer with onion and tomato.', 259.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751267030/Paneer-Pizza-7-500x500_bbkcrq.jpg'),
//  ('Veggie Paradise', 'Golden corn, black olives, capsicum and red paprika.', 289.00, 'https://res.cloudinary.com/djs80vtzi/image/upload/v1751266185/vegetarian-pizza_v7tb6j.jpg');




// https://res.cloudinary.com/djs80vtzi/image/upload/v1750851562/noodles-meat-vegetables-isolated-on-600nw-1026270289_vwabdy.webp	Chinese
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750850804/8f508de7-e0ac-4ba8-b54d-def9db98959e_burger_qf98cz.jpg	Burger
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750870437/delicious-chicken-biryani-with-leg-pieces-and-vegetable-slices-white-background-free-photo_mrcbkm.jpg	Biryani
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750851562/1000_F_515508743_ogcXCWSvbaCX2Mj4oMqA2QOjjx4w2shI_l3wrww.jpg	Pizza
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750870436/360_F_836022861_P5ypy4uFxrkgkLxJZc56jfF72QAxZqol_eqndjo.jpg	North Indian
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750851561/decadent-chocolate-lava-cake-oozing-melted-sauce-garnished-fresh-mint-leaf-truly-delicious-indulgent-dessert-food-baked-377083433_kf1dji.webp	Cake
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750851562/istockphoto-844323348-612x612_eexxyf.jpg	Roll
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750851562/shawarma-with-beef-chicken-vegetables-red-sauce-isolated-white-background_207126-8120_kno4yn.avif	Shawarma
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750851561/360_F_1336584441_tlo8Uh2FpwlEa9BW17X8fhOdVX6Zje7T_fkqlcf.jpg	Khichdi
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750870436/81037561-fresh-vegetable-greek-salad-white-background-top-view_oenqqh.jpg	Salad
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750870440/ice-cream-white-background_564276-2450_y5lawp.avif	Ice Cream
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750851564/1000_F_251803861_515ErQL6HZHZ5mr7g5RITtT9NdGHTorO_vawvv8.jpg	Pasta
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750870437/freshly-baked-pastries-isolated-on-white-background-top-view-J2BFAX_ubgyk3.jpg	Pastry
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750870444/masala-dosa-white-background_893610-39939_wxipz7.avif	Dosa
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750870446/pngtree-noodles-on-white-plate-transparent-background-png-image_16098830_c6av6f.png	Noodles
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750871107/depositphotos_114334202-stock-photo-traditional-south-indian-food-or_rjiea4.webp	South Indian
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750870447/traditional-indian-food-aloo-paratha-potato-stuffed-flat-bread-served-with-tomato-ketchup-curd-colourful-wooden-background-selective-focus_466689-69001_kzay1e.avif	Paratha
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750871116/vada-pav-green-chilli-260nw-1193912221_ihgcm4.webp	Vada
// https://res.cloudinary.com/djs80vtzi/image/upload/v1750871107/chole-bhature-north-indian-food-600nw-2241211669_kqibza.webp	Chhole Bhatoore



// 30-40 mins	Crispy fried chicken with secret spices	4	https://res.cloudinary.com/djs80vtzi/image/upload/v1751105763/kfc-picture-with-colonel-burger_2880x1800_hd0vaz.jpg	KFC
// 25-35 mins	Hot and cheesy pizzas with soft crusts	4	https://res.cloudinary.com/djs80vtzi/image/upload/v1751105764/tmp_840_11-17-2020_105550__glk7sb.jpg	Pizza Hut
// 20-30 mins	Juicy burgers, fries, and shakes	4	https://res.cloudinary.com/djs80vtzi/image/upload/v1751105763/McDonalds-Items_qpyhk6.webp	McDonald's
// 20-30 mins	Premium coffee, frappuccinos, and desserts	5	https://res.cloudinary.com/djs80vtzi/image/upload/v1751105763/l-intro-1688748810_ggxtck.jpg	Starbucks
// 35-45 mins	Authentic Hyderabadi biryani and kebabs	4	https://res.cloudinary.com/djs80vtzi/image/upload/v1751106807/4622468_roetvu.webp	Biryani House
// 22-30 mins	Healthy sandwiches and custom salads	4	https://res.cloudinary.com/djs80vtzi/image/upload/v1751105762/1683217007664_bxrwba.jpg	Subway
// 25-35 mins	Cakes, pastries, and celebration desserts	4	https://res.cloudinary.com/djs80vtzi/image/upload/v1751107028/1_z05y7o.png	Monginis
// 15-25 mins	Traditional Indian kulfi in unique flavors	4	https://res.cloudinary.com/djs80vtzi/image/upload/v1751105761/91gWSmBiNQL._SX679__fi7ffo.jpg	Grameen Kulfi
// 18-28 mins	Naturally made ice creams with no preservatives	4	https://res.cloudinary.com/djs80vtzi/image/upload/v1751105761/500-walnut-ice-cream-1-nic-original-imagh2ar3w94bunm_uwzeq3.webp	NIC Ice Cream
// 28-38 mins	Fast and delicious pizzas with sides	4	https://res.cloudinary.com/djs80vtzi/image/upload/v1751105762/1543240000-screen-shot-2018-11-26-at-134614_extqxy.avif	Domino's
// 18-25 mins	Coffee blends, pastries, and snacks by McDonald's	4	https://res.cloudinary.com/djs80vtzi/image/upload/v1751105762/1011-mccafe_xzboiv.webp	McCafe
// 22-32 mins	Wraps, rice bowls, and Indian fusion meals	4	https://res.cloudinary.com/djs80vtzi/image/upload/v1751107364/c73ecc27d2a9eaa735b1ee95304ba588_kbz3vs.jpg	Faasos
// 20-30 mins	Classic and modern ice cream favorites	4	https://res.cloudinary.com/djs80vtzi/image/upload/v1751105761/6781a6155a5d6a8e986b244a805b82ea_k5a2ip.avif	Kwality Walls
// 30-40 mins	Royal Tandoori made with authentic spices	5	https://res.cloudinary.com/djs80vtzi/image/upload/v1751107363/maxresdefault_he6exc.jpg	Behrouz Tandoori
// 35-45 mins	Rich and slow-cooked meat dish	5	https://res.cloudinary.com/djs80vtzi/image/upload/v1751119389/maxresdefault_1_nokpnl.jpg	Haleem
// 25-35 mins	Creamy and delicious Italian-style pasta	4	https://res.cloudinary.com/djs80vtzi/image/upload/v1751119734/Image-20-scaled_1_m4ojwp.jpg	Pasta