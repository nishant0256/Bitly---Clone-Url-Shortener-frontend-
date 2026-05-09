import { useState } from "react";
import toast from "react-hot-toast";

import { registerUser } from "../../services/authService";

const RegisterForm = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await registerUser(formData);

      toast.success("Registration Successful");

      setFormData({
        name: "",
        email: "",
        password: "",
      });

    } catch (error) {

      console.log(error);

      toast.error("Registration Failed");
    }
  };

  return (
    <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md">

      <h1 className="text-4xl font-bold text-center mb-8">
        Register
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border border-gray-300 px-5 py-4 rounded-2xl outline-none"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border border-gray-300 px-5 py-4 rounded-2xl outline-none"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full border border-gray-300 px-5 py-4 rounded-2xl outline-none"
        />

        <button
          className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-4 rounded-2xl font-semibold"
        >
          Register
        </button>

      </form>

    </div>
  );
};

export default RegisterForm;