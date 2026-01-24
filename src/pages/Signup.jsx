import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api/api";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleSignup(e) {
  e.preventDefault();

  try {
    const res = await apiRequest("/signup/", "POST", { username, password });
    console.log("Signup success:", res);
    navigate("/login");

  } catch (err) {
    console.log("Signup error:", err);

    // 🔥 FIX: if user already exists, still go to login
    if (err?.error === "Username already exists") {
      navigate("/login");
      return;
    }

    alert(err?.error || "Signup failed");
  }
}


  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-4 text-center">Signup</h2>

        <form onSubmit={handleSignup} className="space-y-3">
          <input
            className="w-full border px-3 py-2 rounded-lg"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            className="w-full border px-3 py-2 rounded-lg"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
            Create account
          </button>
        </form>
      </div>
    </div>
  );
}
