import { CheckCircle2 } from "lucide-react";

function OrderSuccess({ orderTotal, onBackHome }) {
  return (
    <section className="fh-flow min-h-screen bg-[#111111] text-white flex items-center justify-center px-6">
      <div className="max-w-xl w-full fh-panel bg-[#242424] rounded-3xl p-10 text-center">
        <div className="flex justify-center">
          <CheckCircle2
            size={80}
            className="text-green-500"
            strokeWidth={1.5}
          />
        </div>

        <h1 className="text-3xl font-extrabold mt-6">
          Your <span className="text-[#FF6B00]">order summary</span>
        </h1>

        <p className="fh-muted text-gray-400 mt-4">
          Your order details are ready. No order has been sent or payment collected.
        </p>

        <div className="mt-8 bg-[#111111] rounded-2xl p-6 text-left">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>

          <div className="flex justify-between fh-muted text-gray-400">
            <span>Status</span>
            <span className="text-green-500 font-semibold">Ready for review</span>
          </div>

          <div className="flex justify-between fh-muted text-gray-400 mt-4">
            <span>Payment Method</span>
            <span className="text-white">Cash on Delivery</span>
          </div>
          <div className="flex justify-between fh-muted text-gray-400 mt-4">
            <span>Order total</span>
            <span className="text-[#FF6B00] font-bold">Rs. {orderTotal}</span>
          </div>
        </div>

        <button
          onClick={onBackHome}
          className="w-full mt-8 fh-primary bg-[#FF6B00] hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition duration-300"
        >
          Return to menu
        </button>
      </div>
    </section>
  );
}

export default OrderSuccess;
