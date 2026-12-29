import { useState } from "react";
import { ArrowLeft } from "lucide-react";

function Register({ onBackHome, onLoginClick }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (fullName.trim().length < 3) {
      setError("Full name must contain at least 3 characters.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const phoneRegex = /^(03\d{9}|\+923\d{9}|923\d{9})$/;

    if (!phoneRegex.test(phone.trim())) {
      setError("Enter a valid Pakistani phone number.");
      return;
    }

    // Password validation
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(password)) {
      setError(
        "Use at least 8 characters, including uppercase, lowercase, a number and a special character.",
      );
      return;
    }

    // Clear all fields
    setFullName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setConfirmPassword("");

    setSuccess("Your details are valid. Account creation is not available yet.");
  };
  return (
    <section className="fh-flow min-h-screen bg-[#111111] px-6 py-16 text-white">
      {/* Back to Home */}
      <button
        type="button"
        onClick={onBackHome}
        className="mb-8 flex items-center gap-2 fh-muted text-gray-400 hover:text-[#FF6B00] transition duration-300"
      >
        <ArrowLeft size={20} />
        Back to Home
      </button>

      {/* Registration Card */}
      <div className="max-w-md mx-auto fh-panel bg-[#242424] rounded-2xl p-8 shadow-xl">
        <h1 className="text-3xl font-extrabold text-center">
          Create Your <span className="text-[#FF6B00]">Account</span>
        </h1>

        <p className="fh-muted text-gray-400 text-center mt-3">
          Create your FoodHub profile. Account services are not connected yet.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-8">
          {/* Full Name */}
          <div>
            <label className="block text-gray-300 mb-2">Full Name</label>
            <input
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                setError("");
                setSuccess("");
              }}
              type="text"
              required
              placeholder="Enter your full name"
              className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#FF6B00]"
            />
          </div>
          {/* Email */}
          <div>
            <label className="block text-gray-300 mb-2">Email Address</label>
            <input
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
                setSuccess("");
              }}
              type="email"
              required
              placeholder="Enter your email"
              className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#FF6B00]"
            />
          </div>
          {/* Phone */}
          <div>
            <label className="block text-gray-300 mb-2">Phone Number</label>
            <input
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setError("");
                setSuccess("");
              }}
              type="tel"
              required
              placeholder="Enter your phone number"
              className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#FF6B00]"
            />
          </div>
          {/* Password */}
          <div>
            <label className="block text-gray-300 mb-2">Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
                setSuccess("");
              }}
              placeholder="Create a password"
              className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#FF6B00]"
            />
          </div>
          {/* Confirm Password */}
          <div>
            <label className="block text-gray-300 mb-2">Confirm Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setError("");
                setSuccess("");
              }}
              placeholder="Confirm your password"
              className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#FF6B00]"
            />
          </div>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          {success && (
            <p className="text-green-500 text-sm text-center">{success}</p>
          )}
          {/* Submit */}
          <button
            type="submit"
            className="w-full fh-primary bg-[#FF6B00] hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition duration-300"
          >
            Review details
          </button>
        </form>

        <p className="fh-muted text-gray-400 text-center mt-6">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onLoginClick}
            className="text-[#FF6B00] font-semibold hover:text-orange-400"
          >
            Login
          </button>
        </p>
      </div>
    </section>
  );
}

export default Register;
