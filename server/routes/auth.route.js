const express = require('express');
const authController = require('../controller/auth.controller.js'); // Điều chỉnh đường dẫn nếu cần

const router = express.Router();

// Định nghĩa route POST cho việc đăng nhập
// URL: /api/v1/auth/login (ví dụ)
router.post('/login', authController.login);

module.exports = router;
