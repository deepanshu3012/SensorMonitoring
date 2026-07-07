import { Link } from "react-router-dom";

import Button from "../common/Button";
import Input from "../common/Input";
import PasswordInput from "../common/PasswordInput";

function SignupForm() {
  return (
    <div className="w-1/2 bg-[#0B1120] flex items-center justify-center px-8">
      <div className="w-full max-w-md bg-[#131B2E] rounded-3xl p-10 shadow-2xl border border-gray-800">

        <h1 className="text-4xl font-bold text-white mb-2">
          Create Account
        </h1>

        <p className="text-gray-400 mb-8">
          Sign up to get started
        </p>

        <Input
          label="Full Name"
          name="fullName"
          placeholder="Enter your full name"
        />

        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="Enter your email"
        />

        <PasswordInput
          label="Password"
          name="password"
          placeholder="Create a password"
        />

        <PasswordInput
          label="Confirm Password"
          name="confirmPassword"
          placeholder="Confirm your password"
        />

        <div className="flex items-start gap-2 mb-6">
          <input
            type="checkbox"
            className="mt-1 accent-violet-600"
          />

          <p className="text-gray-400 text-sm">
            I agree to the Terms & Conditions and Privacy Policy.
          </p>
        </div>

        <Button type="submit">
          Create Account
        </Button>

        <p className="text-center text-gray-400 mt-6">
          Already have an account?{" "}
          <Link
            to="/"
            className="text-violet-400 hover:underline"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default SignupForm;