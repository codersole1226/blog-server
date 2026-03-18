const db = require('../config/db');
const AppError = require('../utils/appError');

// 将 db.query 包装成 Promise
const query = (sql, values = []) => {
    return new Promise((resolve, reject) => {
        db.query(sql, values, (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};

const getPosts = async () => {
    const sql = `
    SELECT id, title, slug, summary, cover_image, status, views, created_at, published_at
    FROM posts
    ORDER BY created_at DESC
  `;
    const result = await query(sql);
    return result;
};

const addPost = async (postData) => {
    const { title, slug, summary, content, cover_image, status, published_at } = postData;
    if (!title || !slug || !content) {
        throw new AppError('title、slug、content 为必填项', 400);
    }
    const sql = `INSERT INTO posts (title, slug, summary, content, cover_image, status, published_at) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const values = [title, slug, summary, content, cover_image, status || 'draft', published_at || null];
    const result = await query(sql, values);
    return {
        id: result.insertId,
        title,
        slug,
    };
};

module.exports = {
    getPosts,
    addPost
};