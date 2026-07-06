import { useState } from "react";
import Button from "../common/Button";

function LoginForm() {
  const [role, setRole] = useState("user");

  return (
    <div className="w-1/2 bg-[#0B1120] flex items-center justify-center px-8">
      <div className="w-full max-w-md bg-[#131B2E] rounded-3xl p-10 shadow-2xl border border-gray-800">

        <h1 className="text-4xl font-bold text-white mb-2">
          Welcome Back
        </h1>

        <p className="text-gray-400 mb-8">
          Sign in to continue
        </p>

        {/* User/Admin Toggle */}
        <div className="flex bg-[#1B2338] rounded-xl p-1 mb-6">

          <button
            onClick={() => setRole("user")}
            className={`flex-1 py-2 rounded-lg transition ${
              role === "user"
                ? "bg-violet-600 text-white"
                : "text-gray-400"
            }`}
          >
            User
          </button>

          <button
            onClick={() => setRole("admin")}
            className={`flex-1 py-2 rounded-lg transition ${
              role === "admin"
                ? "bg-violet-600 text-white"
                : "text-gray-400"
            }`}
          >
            Admin
          </button>

        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="text-gray-300 block mb-2">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-4 rounded-xl bg-[#1B2338] border border-gray-700 text-white outline-none"
          />
        </div>

{/* Password */}
<div className="mb-4">
  <label className="text-gray-300 block mb-2">
    Password
  </label>

  <input
    type="password"
    placeholder="Enter your password"
    className="w-full p-4 rounded-xl bg-[#1B2338] border border-gray-700 text-white outline-none"
  />
</div>

{/* Remember Me & Forgot Password */}

<div className="flex justify-between items-center mb-6">

  <label className="flex items-center gap-2 text-gray-400 text-sm">

    <input
      type="checkbox"
      className="accent-violet-600"
    />

    Remember Me

  </label>

  <button
    className="text-violet-400 hover:text-violet-300 text-sm"
  >
    Forgot Password?
  </button>

</div>

<Button>
  Login
</Button>
      </div>
    </div>
  );
}

export default LoginForm;