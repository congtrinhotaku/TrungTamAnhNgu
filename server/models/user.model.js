const mongoose = require('mongoose');
const { Schema } = mongoose;

// Định nghĩa User Schema dựa trên yêu cầu
const userSchema = new Schema(
  {
    email: {
      type: String,
      required: [true, 'Email là bắt buộc'],
      unique: true,
      trim: true, // Loại bỏ khoảng trắng ở đầu và cuối
      lowercase: true, // Chuyển email về chữ thường
      match: [/\S+@\S+\.\S+/, 'Email không hợp lệ'],
    },
    password_hash: {
      type: String,
      required: [true, 'Mật khẩu là bắt buộc'],
      select: false, // Không trả về trường này khi query
    },
    role: {
      type: String,
      // enum và index đã được loại bỏ để phù hợp với cấu trúc mới
    },
    name: { // Tương ứng với 'Name'
      type: String,
      trim: true,
    },
    gender: { // Tương ứng với 'GioiTinh'
      type: Boolean,
    },
    phoneNumber: { // Tương ứng với 'PhoneNumber'
      type: String,
      trim: true,
    },
    zalo: { // Tương ứng với 'zalo'
      type: String,
      trim: true,
    },
    dateOfBirth: { // Tương ứng với 'NgaySinh'
      type: Date,
    },
    avatar: {
      type: String,
      default: null,
    },
    address: { // Tương ứng với 'DiaChi'
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
    }
  },
  {
    // Tự động thêm createdAt và updatedAt
    timestamps: true,
  }
);

// Tạo model từ schema và export nó
// Mongoose sẽ tự động tạo collection có tên là 'users' (số nhiều của 'User')
const User = mongoose.model('User', userSchema);

module.exports = User;
