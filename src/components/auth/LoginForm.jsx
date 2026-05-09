import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { loginUser } from "../../services/authService";
import useAuth from "../../hooks/useAuth";

const LoginForm = () => {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [formData, setFormData] = useState({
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

      const data = await loginUser(formData);

      login(data);

      toast.success("Login Successful");

      navigate("/dashboard");

    } catch (error) {

      console.log(error);

      toast.error("Invalid Credentials");
    }
  };

  return (
    <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md">

      <h1 className="text-4xl font-bold text-center mb-8">
        Login
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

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
          Login
        </button>

      </form>

    </div>
  );
};

export default LoginForm;