import { useState, forwardRef } from "react";

const PasswordInput = forwardRef(
  ({ label, error, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
      <div className="mb-5">
        <label className="block text-gray-300 mb-2">
          {label}
        </label>

        <div className="relative">

          <input
            ref={ref}
            type={showPassword ? "text" : "password"}
            {...props}
            className={`w-full rounded-xl border p-4 pr-14 bg-[#1B2338] text-white outline-none transition ${
              error
                ? "border-red-500"
                : "border-gray-700 focus:border-violet-500"
            }`}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
          >
            {showPassword ? "🙈" : "👁️"}
          </button>

        </div>

        {error && (
          <p className="text-red-400 text-sm mt-2">
            {error}
          </p>
        )}
      </div>
    );
  }
);

export default PasswordInput;