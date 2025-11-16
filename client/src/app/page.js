"use client"; // Đánh dấu đây là một Client Component

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const logoUrl = "https://i.ibb.co/nqkqfsB9/unnamed-1-removebg-preview-1.png"

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    if (!email || !password) {
      setError("Vui lòng nhập đầy đủ email và mật khẩu.");
      setIsLoading(false);
      return;
    }

    try {
      // Gọi API đăng nhập từ backend
      const res = await fetch(`http://localhost:5000/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Email hoặc mật khẩu không chính xác.");
      }

      // Nếu đăng nhập thành công
      if (data.status === "success") {
        // 1. Lưu token vào localStorage
        localStorage.setItem("token", data.token);

        // 2. Chuyển hướng dựa trên vai trò (role)
        const role = data.data.role;
        if (role === "A") {
          router.push("/admin");
        } else if (role === "G") {
          router.push("/GiangVien");
        } else if (role === "H") {
          router.push("/HocVien");
        } else {
          // Mặc định chuyển đến trang dashboard nếu role không xác định
          router.push("/dashboard");
        }
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100">
      {/* Container chính với layout 2 cột trên màn hình lớn */}
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-md grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        {/* Cột bên trái: Logo và thông tin */}
        <div className="flex flex-col items-center justify-center p-12 border-r border-gray-200">
          <img
            src={logoUrl}
            alt="Logo"
            width={120}
            height={120}
            className="mb-6"
          />
          <h2 className="text-3xl font-bold mb-2 text-center text-gray-800">
            Trung Tâm Anh Ngữ EMC
          </h2>
          <p className="text-center text-gray-500">
            Vui lòng đăng nhập để sử dụng các tính năng của hệ thống
          </p>
        </div>

        {/* Cột bên phải: Form đăng nhập */}
        <div className="p-12 flex flex-col justify-center">
          <h1 className="text-2xl font-semibold mb-6 text-gray-700 text-center">
            Đăng nhập
          </h1>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="password"
              placeholder="Mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <button
              type="submit"
              disabled={isLoading}
              className="p-3 font-semibold text-white bg-blue-500 rounded cursor-pointer hover:bg-blue-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isLoading ? "Đang xử lý..." : "Đăng nhập"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
