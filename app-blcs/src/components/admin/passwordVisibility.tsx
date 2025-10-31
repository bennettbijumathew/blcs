'use client';
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function PasswordVisibility() {
  const [isVisible, setIsVisible] = useState(false);
  const togglePasswordVisibility = () => {
    setIsVisible((prev) => !prev);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Temporary Password
      </label>
      <div className="relative">
        <input
          name="tempPassword"
          type={isVisible ? "text" : "password"} 
          required
          placeholder="Temporary Password"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
        />
        <button
          type="button"
          onClick={togglePasswordVisibility}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5 text-gray-600 hover:text-gray-900"
          aria-label={isVisible ? "Hide password" : "Show password"}
        >
          {isVisible ? (<EyeOff className="h-5 w-5" />) : (<Eye className="h-5 w-5" />)}
        </button>
      </div>
    </div>
  );
}
