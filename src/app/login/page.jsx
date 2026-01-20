"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "test@test.com" && password === "123456") {
      Cookies.set("auth", "true");
      router.push("/items");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <form onSubmit={handleLogin} className="max-w-md mx-auto mt-20 p-6 border">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      {error && <p className="text-red-500">{error}</p>}
      <input className="border w-full p-2 mb-3" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
      <input className="border w-full p-2 mb-3" type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} />
      <button className="bg-blue-600 text-white px-4 py-2 w-full">Login</button>
    </form>
  );
};

export default Login;