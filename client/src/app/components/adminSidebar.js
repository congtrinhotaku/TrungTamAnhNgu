"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { GraduationCap, Book, BookOpen, Users, UserCircle, School, Presentation, Sun, Moon, LogOut, User } from 'lucide-react';

const Sidebar = ({ darkMode, setDarkMode }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const menuItems = [
    { icon: <GraduationCap size={20} />, label: 'Cơ Sở và Phòng Học', href: 'admin/coso' },
    { icon: <Book size={20} />, label: 'Phân Loại Khóa Học', href: 'admin/phanloai' },
    { icon: <BookOpen size={20} />, label: 'Quản lý Khóa Học', href: 'admin/khoahoc' },
    { icon: <UserCircle size={20} />, label: 'Quản lý Tài Khoản', href: 'admin/taikhoan' },
    { icon: <School size={20} />, label: 'Quản lý Học Viên', href: 'admin/hocvien' },
    { icon: <Presentation size={20} />, label: 'Quản lý Giảng viên', href: 'admin/giangvien' },
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    console.log('Đăng xuất');
    // Thêm logic đăng xuất ở đây
  };

  return (
    <div className={`w-64 h-screen flex flex-col ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'} border-r-2 border-purple-500`}>
      {/* Header with Logo Image */}
      <div className="p-4 border-b-2 border-dashed border-purple-500">
        <div className="flex flex-col items-center">
          <img 
            src="https://i.ibb.co/nqkqfsB9/unnamed-1-removebg-preview-1.png" 
            alt="ECM Logo" 
            className="w-24 h-24 object-contain mb-2 rounded-lg"
          />
          <p className="text-xs text-gray-500 mt-1">ADMIN</p>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 py-4 overflow-y-auto">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className={`flex w-full items-center gap-3 px-4 py-3 cursor-pointer transition-all ${
              darkMode ? 'hover:bg-gray-800' : 'hover:bg-purple-50'
            } border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
          >
            <div className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{item.icon}</div>
            <span className="text-sm font-medium text-left">{item.label}</span>
          </Link>
        ))}
      </div>

      {/* Footer */}
      <div className="border-t-2 border-dashed border-purple-500 p-4">
        {/* Theme Toggle Button */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`w-full flex items-center justify-center gap-2 p-2 rounded-lg mb-3 transition-colors ${
            darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'
          }`}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          <span className="text-sm font-medium">
            {darkMode ? 'Chế độ sáng' : 'Chế độ tối'}
          </span>
        </button>

        {/* User Profile with Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors ${
              darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-purple-50 hover:bg-purple-100'
            }`}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-red-400 to-pink-600 rounded-full flex items-center justify-center flex-shrink-0">
              <UserCircle size={20} className="text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold">ADMIN</p>
            </div>
            <svg 
              className={`w-4 h-4 text-gray-500 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div className={`absolute bottom-full left-0 right-0 mb-2 rounded-lg shadow-lg overflow-hidden ${
              darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
            }`}>
              <Link
                href="/profile"
                onClick={() => setDropdownOpen(false)}
                className={`flex w-full items-center gap-3 px-4 py-3 transition-colors ${
                  darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
                }`}
              >
                <User size={18} />
                <span className="text-sm">Thông tin cá nhân</span>
              </Link>
              <button
                onClick={() => {
                  setDropdownOpen(false);
                  handleLogout();
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                  darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
                } text-red-500`}
              >
                <LogOut size={18} />
                <span className="text-sm">Đăng xuất</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;