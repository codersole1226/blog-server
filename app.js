const swaggerUi = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');



const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const postsRouter = require('./routes/posts');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;



// swagger配置
const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'My Blog API',
            version: '1.0.0',
            description: 'API documentation for My Blog'
        },
        servers: [
            {
                url: `http://localhost:${PORT}`
            }
        ]
    },
    apis: ['./routes/*.js'] // 指定API文档注释所在的文件
}
const swaggerSpec = swaggerJsDoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(cors());
app.use(express.json());

app.use('/api/posts', postsRouter);

// 错误处理中间件（必须在路由之后）
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});