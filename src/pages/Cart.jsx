import { useCart } from "../context/CartContext";
import FoodImage from "../components/FoodImage";

function Cart({ onContinueShopping, onCheckout }) {
  const { cartItems, increaseQuantity, decreaseQuantity } = useCart();

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const deliveryFee = cartItems.length > 0 ? 150 : 0;

  const total = subtotal + deliveryFee;

  return (
    <section className="fh-flow min-h-screen bg-[#111111] px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            Your <span className="text-[#FF6B00]">shopping bag</span>
          </h1>

          <p className="fh-muted text-gray-400 mt-3">
            Review your selections, adjust quantities and see your total.
          </p>
        </div>

        {/* Cart Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Your selections */}
          <div className="lg:col-span-2 fh-panel bg-[#242424] rounded-2xl p-6">
            <h2 className="text-white text-xl font-bold">Your selections</h2>
            {cartItems.length === 0 ? (
              <p className="fh-muted text-gray-400 mt-6">
                Your bag is empty. Explore the menu and add something delicious.
              </p>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="mt-5 flex items-center gap-4 border-b border-white/10 pb-4"
                >
                  <FoodImage food={item} className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl shrink-0" />

                  <div className="flex-1">
                    <h3 className="text-white font-semibold">{item.name}</h3>

                    <p className="fh-muted text-gray-400 mt-1">Rs. {item.price}</p>
                    <p className="text-[#FF6B00] font-bold mt-2">
                      Item Total: Rs. {item.price * item.quantity}
                    </p>
                    <div className="flex items-center gap-4 mt-3">
                      <button
                        onClick={() => decreaseQuantity(item.id)} aria-label={`Decrease quantity of ${item.name}`}
                        className="bg-[#111111] text-white w-8 h-8 rounded-lg hover:bg-[#FF6B00]"
                      >
                        -
                      </button>

                      <span className="text-white font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id)} aria-label={`Increase quantity of ${item.name}`}
                        className="bg-[#111111] text-white w-8 h-8 rounded-lg hover:bg-[#FF6B00]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Order Summary */}
          <div className="fh-panel bg-[#242424] rounded-2xl p-6">
            <h2 className="text-white text-xl font-bold">Order Summary</h2>

            <div className="flex justify-between mt-6">
              <span className="fh-muted text-gray-400">Subtotal</span>
              <span className="text-white font-bold">Rs. {subtotal}</span>
            </div>

            <div className="flex justify-between mt-4">
              <span className="fh-muted text-gray-400">Delivery Fee</span>
              <span className="text-white font-bold">Rs. {deliveryFee}</span>
            </div>

            <div className="border-t border-white/10 mt-6 pt-5 flex justify-between">
              <span className="text-white font-bold text-lg">Total</span>
              <span className="text-[#FF6B00] font-extrabold text-xl">
                Rs. {total}
              </span>
            </div>
            <button
              onClick={onCheckout} disabled={cartItems.length === 0}
              className="w-full mt-4 fh-primary bg-[#FF6B00] hover:bg-white hover:text-black text-white font-bold py-3 rounded-xl transition-colors"
            >
              Proceed to Checkout
            </button>
            <button
              onClick={onContinueShopping}
              className="w-full mt-6 fh-secondary bg-[#FF6B00] hover:bg-white hover:text-black text-white font-bold py-3 rounded-xl transition-colors"
            >
              Back to menu
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cart;
