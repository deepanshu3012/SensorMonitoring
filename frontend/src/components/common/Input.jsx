import { forwardRef } from "react";

const Input = forwardRef(
  ({ label, error, ...props }, ref) => {
    return (
      <div className="mb-5">
        <label className="block text-gray-300 mb-2">
          {label}
        </label>

        <input
          ref={ref}
          {...props}
          className={`w-full rounded-xl border p-4 bg-[#1B2338] text-white outline-none transition ${
            error
              ? "border-red-500"
              : "border-gray-700 focus:border-violet-500"
          }`}
        />

        {error && (
          <p className="text-red-400 text-sm mt-2">
            {error}
          </p>
        )}
      </div>
    );
  }
);

export default Input;