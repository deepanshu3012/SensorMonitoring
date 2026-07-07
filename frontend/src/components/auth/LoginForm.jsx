import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema } from "../../validation/authSchema";

import Button from "../common/Button";
import Input from "../common/Input";
import PasswordInput from "../common/PasswordInput";

function LoginForm() {
  const [role, setRole] = useState("user");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    console.log("Login Data:", data);
    console.log("Role:", role);

    // Backend API integration will be added later
  };

  return (
    <div className="w-1/2 bg-[#0B1120] flex items-center justify-center px-8">
      <div className="w-full max-w-md bg-[#131B2E] rounded-3xl p-10 shadow-2xl border border-gray-800">

        <h1 className="text-4xl font-bold text-white mb-2">
          Welcome Back
        </h1>

        <p className="text-gray-400 mb-8">
          Sign in to continue
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* User/Admin Toggle */}
          <div className="flex bg-[#1B2338] rounded-xl p-1 mb-6">

            <button
              type="button"
              onClick={() => setRole("user")}
              className={`flex-1 py-2 rounded-lg transition ${
                role === "user"
                  ? "bg-violet-600 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              User
            </button>

            <button
              type="button"
              onClick={() => setRole("admin")}
              className={`flex-1 py-2 rounded-lg transition ${
                role === "admin"
                  ? "bg-violet-600 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Admin
            </button>

          </div>

          <Input
            label="Email"
            type="email"
            placeholder="Enter your email"
            error={errors.email?.message}
            {...register("email")}
          />

          <PasswordInput
            label="Password"
            placeholder="Enter your password"
            error={errors.password?.message}
            {...register("password")}
          />

          <div className="flex justify-between items-center mb-6">

            <label className="flex items-center gap-2 text-gray-400 text-sm">
              <input type="checkbox" className="accent-violet-600" />
              Remember Me
            </label>

            <button
              type="button"
              className="text-violet-400 hover:text-violet-300 text-sm"
            >
              Forgot Password?
            </button>

          </div>

          <Button type="submit">
            {isSubmitting ? "Logging in..." : "Login"}
          </Button>

          <p className="text-center text-gray-400 mt-6">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-violet-400 hover:underline"
            >
              Sign Up
            </Link>
          </p>

        </form>

      </div>
    </div>
  );
}

export default LoginForm;