import { useCart } from "../context/CartContext";
import { useState } from "react";

function Checkout({ onOrderPlaced }) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const { cartItems } = useCart();

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const deliveryFee = cartItems.length > 0 ? 150 : 0;

  const total = subtotal + deliveryFee;

  const handleSubmit = (e) => {
    e.preventDefault();
    onOrderPlaced(total);
  };
  return (
    <section className="fh-flow min-h-screen bg-[#111111] text-white px-6 py-16">
      <form onSubmit={handleSubmit} className="max-w-6xl mx-auto">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-extrabold">
            Delivery <span className="text-[#FF6B00]">checkout</span>
          </h1>
          <div className="mt-10 fh-panel bg-[#242424] rounded-2xl p-6">
            <h2 className="text-2xl font-bold mb-6">Delivery details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="delivery-name" className="block text-gray-300 mb-2">Full name</label>
                <input
                  required
                  id="delivery-name" autoComplete="name" value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#FF6B00]"
                />
              </div>

              <div>
                <label htmlFor="delivery-phone" className="block text-gray-300 mb-2">Phone number</label>
                <input
                  required
                  id="delivery-phone" autoComplete="tel" value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="tel"
                  placeholder="03XX XXXXXXX"
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#FF6B00]"
                />
              </div>
            </div>
            <div className="mt-6">
              <label htmlFor="delivery-address" className="block text-gray-300 mb-2">Delivery address
              </label>

              <textarea
                required
                id="delivery-address" autoComplete="street-address" value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows="3"
                placeholder="Street, house or apartment, city and nearby landmark"
                className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#FF6B00] resize-none"
              />
            </div>
          </div>
          <div className="mt-8 fh-panel bg-[#242424] rounded-2xl p-6">
            <h2 className="text-2xl font-bold mb-6">Your order summary</h2><p className="fh-muted text-sm mb-4">Cash on delivery · No online payment is collected.</p>

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b border-white/10 py-4"
              >
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="fh-muted text-gray-400 text-sm">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <p className="font-bold">Rs. {item.price * item.quantity}</p>
              </div>
            ))}
            <div className="mt-6 space-y-4">
              <div className="flex justify-between">
                <span className="fh-muted text-gray-400">Subtotal</span>
                <span className="font-bold">Rs. {subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span className="fh-muted text-gray-400">Delivery Fee</span>
                <span className="font-bold">Rs. {deliveryFee}</span>
              </div>

              <div className="border-t border-white/10 pt-5 flex justify-between">
                <span className="text-lg font-bold">Grand Total</span>
                <span className="text-xl font-extrabold text-[#FF6B00]">
                  Rs. {total}
                </span>
              </div>
            </div>
          </div>
          <p className="fh-muted text-sm mt-6">This checkout reviews your order details; live fulfilment is not connected yet.</p>
          <button
            type="submit"
            className="w-full mt-8 fh-primary bg-[#FF6B00] hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition duration-300"
          >
            Continue to confirmation
          </button>
        </div>
      </form>
    </section>
  );
}

export default Checkout;
