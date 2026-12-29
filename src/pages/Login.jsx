import { ArrowLeft } from "lucide-react";

export default function Login({ onBackHome, onRegisterClick }) {
  return (
    <section className="fh-flow min-h-screen bg-[#111111] px-6 py-16">
      <button
        type="button"
        onClick={onBackHome}
        className="mb-8 flex items-center gap-2 fh-muted text-gray-400 hover:text-[#FF6B00] transition duration-300"
      >
        <ArrowLeft size={20} />
        Back to Home
      </button>
      <div className="max-w-md mx-auto text-white fh-panel bg-[#242424] rounded-2xl p-8 shadow-xl">
        <h1 className="text-3xl font-extrabold text-center">
          Welcome <span className="text-[#FF6B00]">back</span>
        </h1>

        <p className="fh-muted text-gray-400 text-center mt-3">
          Sign in to your FoodHub account. Account services are not connected yet.
        </p>

        <form className="flex flex-col gap-5 mt-8">
          <div>
            <label className="block text-gray-300 mb-2">Email Address</label>
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#FF6B00]"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Password</label>
            <input
              type="password"
              required
              placeholder="Enter your password"
              className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#FF6B00]"
            />
          </div>

          <button
            type="submit"
            className="w-full fh-primary bg-[#FF6B00] hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition duration-300"
          >
            Sign in
          </button>
        </form>

        <p className="fh-muted text-gray-400 text-center mt-6">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={onRegisterClick}
            className="text-[#FF6B00] font-semibold"
          >
            Register
          </button>
        </p>
      </div>
    </section>
  );
}
