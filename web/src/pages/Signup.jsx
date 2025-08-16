import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../store/useAuth";

function Signup() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setNewPassword] = useState(""); // Renamed to setNewPassword
  const [error, setError] = useState(null);
  const { signup, verify, setPassword } = useAuth();
  const navigate = useNavigate();

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await signup(name, email);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.error || "Signup failed");
    }
  };

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await verify(email, code);
      setStep(3);
    } catch (err) {
      setError(err.response?.data?.error || "Verification failed");
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await setPassword(email, password); // Uses useAuth's setPassword
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Password setup failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#fff8f0] flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-[#E31837] mb-6 text-center">
          Bagara Box 220 Signup
        </h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}

        {step === 1 && (
          <form onSubmit={handleEmailSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2 border rounded"
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 border rounded"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#f4712f] text-white px-4 py-2 rounded-full hover:bg-[#FFD600] hover:text-[#f4712f]"
            >
              Send Verification Code
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifySubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Verification Code
              </label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full p-2 border rounded"
                maxLength={6}
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#f4712f] text-white px-4 py-2 rounded-full hover:bg-[#FFD600] hover:text-[#f4712f]"
            >
              Verify Code
            </button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handlePasswordSubmit}>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setNewPassword(e.target.value)} // Uses setNewPassword
                className="w-full p-2 border rounded"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#f4712f] text-white px-4 py-2 rounded-full hover:bg-[#FFD600] hover:text-[#f4712f]"
            >
              Set Password
            </button>
          </form>
        )}

        <p className="mt-4 text-center text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-[#E31837] hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
