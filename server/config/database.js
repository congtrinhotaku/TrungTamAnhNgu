const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      console.error('Lỗi: Vui lòng cung cấp chuỗi kết nối MONGODB_URI trong file .env');
      process.exit(1); // Thoát ứng dụng nếu không có URI
    }

    // Kết nối tới MongoDB bằng URI
    const conn = await mongoose.connect(mongoURI);

    console.log(`Kết nối MongoDB thành công: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Lỗi kết nối MongoDB: ${error.message}`);
    // Thoát khỏi tiến trình với mã lỗi
    process.exit(1);
  }
};

module.exports = connectDB;