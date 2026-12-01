import { Link } from "react-router-dom";

import { useState } from "react";
import api from "../services/api";

function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [message, setMessage] = useState("");

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Handle registration
    const handleRegister = async (e) => {
        e.preventDefault();

        try {
const response = await api.post("/auth/register", formData);
            setMessage(response.data);

            setFormData({
                name: "",
                email: "",
                password: "",

            });
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Registration failed"
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
                <h1 className="text-3xl font-bold text-center text-slate-800 mb-2">
                    Create Account
                </h1>
                <p className="text-center text-slate-500 md-8">Join MeetingConnect</p>

                <form onSubmit={handleRegister} className="space-y-5">
                    <div>
                        <label className="block mb-2 font-medium text-slate-700">
                            Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            required
                            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block mb-2 font-medium text-slate-700">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium text-slate-700">
                            Password
                        </label>
                      <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            required
                            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    
                    <button type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-600 font-medium"
                    >
                        {showPassword ? "Hide" : "show"}
                        
                    </button>
                       </div>
                       </div>
                        <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300"
                    >
                        Register
                    </button>

<p className="mt-4 text-center text-sm text-gray-600">
    Already have an account?{" "}
    <Link
        to="/login"
        className="font-semibold text-blue-600 hover:text-blue-800"
    >
        Login
    </Link>
</p>

                </form>

                {message && (
                    <p className="text-center mt-5 text-sm text-slate-600">
                        {message}
                    </p>
                )}

            </div>

        </div>
    );
}
export default Register;