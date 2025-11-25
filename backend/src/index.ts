import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import imageRoutes from './routes/images';

const app = express();
const PORT = process.env.PORT || 16162;

// 中间件
app.use(cors());
app.use(express.json());

// 确保上传目录存在
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// API 路由
app.use('/api', imageRoutes);

// 静态文件服务 - 图片直连
app.use('/uploads', express.static(uploadsDir));

// 生产环境下服务前端静态文件
const frontendPath = path.join(__dirname, '..', 'public');
if (fs.existsSync(frontendPath)) {
  app.use(express.static(frontendPath));
  
  // 所有其他路由返回 index.html (SPA)
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
