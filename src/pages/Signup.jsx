console.log("🔥🔥🔥 THIS SIGNUP FILE IS LOADED 🔥🔥🔥");



import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api/api";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSignup(e) {
  e.preventDefault();
  console.log("SUBMIT CLICKED");

  try {
    const res = await apiRequest("/signup/", "POST", { username, password });
    console.log("API SUCCESS:", res);
  } catch (err) {
    console.log("API ERROR:", err);
  }

  console.log("ABOUT TO REDIRECT");
  alert("About to redirect to login");
  window.location.href = "/login";
}



  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-4 text-center">🚨 SIGNUP PAGE TEST 123 🚨</h2>

        <form onSubmit={handleSignup} className="space-y-3">
          <input
            className="w-full border px-3 py-2 rounded-lg"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            className="w-full border px-3 py-2 rounded-lg"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create account"}
          </button>
        </form>
      </div>
    </div>
  );
}
