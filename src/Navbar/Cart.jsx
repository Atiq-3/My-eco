import { useContext, useEffect, useState } from "react";
import { CartContext } from "../MenuBar/CartContext";

 function Cart() {
  const { cart, setCart, clearCart } = useContext(CartContext);
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    const initialQty = {};
    cart.forEach((item) => {
      initialQty[item.id] = initialQty[item.id] || 1;
    });
    setQuantities(initialQty);
  }, [cart]);

  const updateQty = (id, type) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: type === "inc" ? prev[id] + 1 : Math.max(prev[id] - 1, 1),
    }));
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
  };

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * (quantities[item.id] || 1),
    0
  );

  const placeOrder = () => {
    alert("✅ Order placed successfully!");
    clearCart();
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-white border rounded-lg shadow p-4"
            >
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-md"
              />
              <div className="flex-1 mx-4">
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
                <p className="text-green-600 font-bold">₹{item.price}</p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => updateQty(item.id, "dec")}
                  className="px-3 py-1 bg-gray-200 rounded"
                >
                  −
                </button>
                <span className="font-semibold">{quantities[item.id]}</span>
                <button
                  onClick={() => updateQty(item.id, "inc")}
                  className="px-3 py-1 bg-gray-200 rounded"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeItem(item.id)}
                className="text-red-600 font-bold ml-4"
              >
                ❌
              </button>
            </div>
          ))}

          <div className="text-right mt-6 border-t pt-4">
            <h4 className="text-xl font-bold">
              Total: ₹<span>{totalAmount}</span>
            </h4>
            <button
              onClick={placeOrder}
              className="mt-3 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-medium"
            >
              Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;