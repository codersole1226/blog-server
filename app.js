const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const db = require('./config/db');
const postsRouter = require('./routes/posts');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'server is running' });
});

app.get('/test_bd', (req, res) => {
    db.connect(err => {
        if (err) {
            console.log('数据库连接失败', err);
            return res.status(500).json({
                message: '数据库连接失败',
                error: err.message
            });
        }

        res.json({
            message: '数据库连接成功'
        });
    });
});

app.use('/api/posts', postsRouter);

// 错误处理中间件（必须在路由之后）
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});