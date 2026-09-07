import { useState, type SyntheticEvent } from "react";

export interface RegisterForm {
  name: string;
  email: string;
  gender: string;
  dob: string;
}

const RegisterPage = () => {
  const initialFormState: RegisterForm = {
    name: "",
    email: "",
    gender: "",
    dob: "",
  };

  const [registerForm, setRegisterForm] =
    useState<RegisterForm>(initialFormState);

  const [errors, setErrors] = useState<Partial<RegisterForm>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setRegisterForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Remove error when user starts correcting the field
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors: Partial<RegisterForm> = {};

    if (!registerForm.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!registerForm.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!registerForm.gender) {
      newErrors.gender = "Please select your gender";
    }

    if (!registerForm.dob) {
      newErrors.dob = "Date of birth is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    console.log("Submitted Data:", registerForm);

    // API call can go here
    // await fetch(...)

    setRegisterForm(initialFormState);
  };
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-6 rounded-xl shadow-md space-y-5"
      >
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">Register</h1>

          <p className="text-sm text-gray-500 mt-1">Create your account</p>
        </div>

        {/* Name */}
        <div className="space-y-1">
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700"
          >
            Name
          </label>

          <input
            id="name"
            type="text"
            name="name"
            value={registerForm.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className={`w-full px-3 py-2 rounded-md border outline-none transition ${
              errors.name
                ? "border-red-500"
                : "border-gray-300 focus:border-blue-500"
            }`}
          />

          {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            Email
          </label>

          <input
            id="email"
            type="email"
            name="email"
            value={registerForm.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className={`w-full px-3 py-2 rounded-md border outline-none transition ${
              errors.email
                ? "border-red-500"
                : "border-gray-300 focus:border-blue-500"
            }`}
          />

          {errors.email && (
            <p className="text-sm text-red-500">{errors.email}</p>
          )}
        </div>

        {/* Gender */}
        <div className="space-y-1">
          <label
            htmlFor="gender"
            className="block text-sm font-medium text-gray-700"
          >
            Gender
          </label>

          <select
            id="gender"
            name="gender"
            value={registerForm.gender}
            onChange={handleChange}
            className={`w-full px-3 py-2 rounded-md border bg-white outline-none transition ${
              errors.gender
                ? "border-red-500"
                : "border-gray-300 focus:border-blue-500"
            }`}
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>

          {errors.gender && (
            <p className="text-sm text-red-500">{errors.gender}</p>
          )}
        </div>

        {/* Date of Birth */}
        <div className="space-y-1">
          <label
            htmlFor="dob"
            className="block text-sm font-medium text-gray-700"
          >
            Date of Birth
          </label>

          <input
            id="dob"
            type="date"
            name="dob"
            value={registerForm.dob}
            onChange={handleChange}
            className={`w-full px-3 py-2 rounded-md border outline-none transition ${
              errors.dob
                ? "border-red-500"
                : "border-gray-300 focus:border-blue-500"
            }`}
          />

          {errors.dob && <p className="text-sm text-red-500">{errors.dob}</p>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-black text-white py-2.5 rounded-md font-medium hover:bg-green-400 hover:text-black transition-colors cursor-pointer"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;
