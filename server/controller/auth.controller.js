const User = require('../models/user.model'); // Điều chỉnh đường dẫn nếu cần
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Hàm xử lý đăng nhập
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Kiểm tra xem email và password có được cung cấp không
    if (!email || !password) {
      return res.status(400).json({
        status: 'fail',
        message: 'Vui lòng cung cấp email và mật khẩu.',
      });
    }

    // 2. Tìm người dùng trong DB và lấy cả password_hash
    // Vì trong model đã set select: false, ta cần dùng .select('+password_hash')
    const user = await User.findOne({ email }).select('+password_hash');

    // 3. Nếu không có người dùng hoặc mật khẩu không đúng, trả về lỗi
    // Dùng bcrypt.compare để so sánh mật khẩu an toàn
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({
        status: 'fail',
        message: 'Email hoặc mật khẩu không chính xác.',
      });
    }
    
    // 4. Kiểm tra xem tài khoản có bị vô hiệu hóa không
    if (user.status !== 'active') {
      return res.status(403).json({
        status: 'fail',
        message: 'Tài khoản của bạn đã bị khóa hoặc chưa được kích hoạt.',
      });
    }

    // 5. Nếu mọi thứ đều ổn, tạo và gửi token cho client
    const token = jwt.sign(
      { id: user._id, role: user.role }, // Payload chứa thông tin muốn gửi đi
      process.env.JWT_SECRET, // Chuỗi bí mật
      {
        expiresIn: process.env.JWT_EXPIRES_IN, // Thời gian hết hạn
      }
    );

    // Xóa password_hash khỏi đối tượng user trước khi gửi về client
    user.password_hash = undefined;

    res.status(200).json({
      status: 'success',
      token,
      data: {
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Đã có lỗi xảy ra từ server.',
    });
  }
};
