const express = require('express');
const { getPosts, addPost } = require('../controllers/postController');

const router = express.Router();
/**
 * @swagger
 * /api/posts:
 *   get:
 *     summary: 获取文章列表
 *     responses:
 *       200:
 *         description: 成功返回文章列表
 */
router.get('/', getPosts);
/**
 * @swagger
 * /api/posts:
 *   post:
 *     summary: 新增文章
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - slug
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *               slug:
 *                 type: string
 *               summary:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       201:
 *         description: 创建成功
 */
router.post('/', addPost);

module.exports = router;
