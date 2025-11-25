import { Router, Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';
import { eq, desc } from 'drizzle-orm';
import { db, schema } from '../db';

const router = Router();

// 配置 multer 存储
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    const uploadsDir = path.join(__dirname, '..', '..', 'uploads');
    cb(null, uploadsDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const filename = `${Date.now()}-${uuidv4()}${ext}`;
    cb(null, filename);
  }
});

// 文件过滤器 - 只允许图片
const fileFilter = (_req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('只允许上传图片文件 (JPEG, PNG, GIF, WebP, SVG)'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB
  }
});

// 上传图片
router.post('/images/upload', upload.single('image'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: '请选择要上传的图片' });
    }

    const id = uuidv4();
    const imageData = {
      id,
      originalName: req.file.originalname,
      filename: req.file.filename,
      filepath: `/uploads/${req.file.filename}`,
      mimetype: req.file.mimetype,
      size: req.file.size
    };

    await db.insert(schema.images).values(imageData);

    const [image] = await db.select().from(schema.images).where(eq(schema.images.id, id));

    res.status(201).json({
      message: '图片上传成功',
      image: {
        ...image,
        original_name: image.originalName,
        created_at: image.createdAt,
        url: `${req.protocol}://${req.get('host')}${image.filepath}`
      }
    });
  } catch (error) {
    console.error('上传错误:', error);
    res.status(500).json({ error: '图片上传失败' });
  }
});

// 获取图片列表
router.get('/images', async (_req: Request, res: Response) => {
  try {
    const images = await db.select().from(schema.images).orderBy(desc(schema.images.createdAt));
    const imagesWithUrls = images.map(image => ({
      ...image,
      original_name: image.originalName,
      created_at: image.createdAt,
      url: `${_req.protocol}://${_req.get('host')}${image.filepath}`
    }));
    res.json(imagesWithUrls);
  } catch (error) {
    console.error('获取列表错误:', error);
    res.status(500).json({ error: '获取图片列表失败' });
  }
});

// 获取单张图片信息
router.get('/images/:id', async (req: Request, res: Response) => {
  try {
    const [image] = await db.select().from(schema.images).where(eq(schema.images.id, req.params.id));
    if (!image) {
      return res.status(404).json({ error: '图片不存在' });
    }
    res.json({
      ...image,
      original_name: image.originalName,
      created_at: image.createdAt,
      url: `${req.protocol}://${req.get('host')}${image.filepath}`
    });
  } catch (error) {
    console.error('获取图片错误:', error);
    res.status(500).json({ error: '获取图片信息失败' });
  }
});

// 删除图片
router.delete('/images/:id', async (req: Request, res: Response) => {
  try {
    const [image] = await db.select().from(schema.images).where(eq(schema.images.id, req.params.id));
    if (!image) {
      return res.status(404).json({ error: '图片不存在' });
    }

    // 删除文件
    const filePath = path.join(__dirname, '..', '..', 'uploads', image.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // 删除数据库记录
    await db.delete(schema.images).where(eq(schema.images.id, req.params.id));

    res.json({ message: '图片删除成功' });
  } catch (error) {
    console.error('删除错误:', error);
    res.status(500).json({ error: '图片删除失败' });
  }
});

export default router;
