const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;

// ---------- 中间件 ----------
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 确保目录存在
const dataDir = path.join(__dirname, 'data');
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const messagesFile = path.join(dataDir, 'messages.json');
if (!fs.existsSync(messagesFile)) fs.writeFileSync(messagesFile, '[]', 'utf8');

// ---------- 文件上传配置 ----------
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allow = ['.png', '.jpg', '.jpeg', '.gif', '.webp'];
    if (allow.includes(path.extname(file.originalname).toLowerCase())) cb(null, true);
    else cb(new Error('仅支持图片文件'));
  }
});

// ---------- 工具函数 ----------
function readMessages() {
  try {
    return JSON.parse(fs.readFileSync(messagesFile, 'utf8'));
  } catch (e) {
    return [];
  }
}
function writeMessages(list) {
  fs.writeFileSync(messagesFile, JSON.stringify(list, null, 2), 'utf8');
}

// ---------- API 路由 ----------

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// 留言板：获取
app.get('/api/messages', (req, res) => {
  res.json(readMessages());
});

// 留言板：新增
app.post('/api/messages', (req, res) => {
  const { name, content } = req.body || {};
  if (!name || !content) {
    return res.status(400).json({ error: 'name 和 content 必填' });
  }
  if (content.length > 200) {
    return res.status(400).json({ error: '内容不能超过 200 字' });
  }
  const list = readMessages();
  const msg = {
    id: Date.now().toString(36),
    name: String(name).slice(0, 20),
    content: String(content).slice(0, 200),
    createdAt: new Date().toISOString()
  };
  list.unshift(msg);
  writeMessages(list);
  res.status(201).json(msg);
});

// 留言板：删除
app.delete('/api/messages/:id', (req, res) => {
  const list = readMessages();
  const next = list.filter(m => m.id !== req.params.id);
  if (next.length === list.length) {
    return res.status(404).json({ error: '留言不存在' });
  }
  writeMessages(next);
  res.json({ ok: true });
});

// 示例：模拟第三方 API 代理（对外部接口的封装能力）
app.get('/api/quote', async (req, res) => {
  try {
    const r = await fetch('https://api.github.com/zen', {
      headers: { 'User-Agent': 'portfolio-app' }
    });
    const text = await r.text();
    res.json({ quote: text });
  } catch (e) {
    res.status(500).json({ error: '获取失败' });
  }
});

// 文件上传
app.post('/api/upload', (req, res) => {
  upload.single('file')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    if (!req.file) {
      return res.status(400).json({ error: '请选择文件' });
    }
    res.json({
      ok: true,
      url: `/uploads/${req.file.filename}`,
      size: req.file.size
    });
  });
});

// ---------- 启动 ----------
app.listen(PORT, () => {
  console.log(`✅ 作品集服务已启动： http://localhost:${PORT}`);
});