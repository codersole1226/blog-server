const postService = require('../services/postService');
const ApiResponse = require('../utils/response');

const getPosts = async (req, res, next) => {
    try {
        const posts = await postService.getPosts();
        ApiResponse.success(res, 'Posts fetched successfully', posts);
    } catch (err) {
        next(err);
    }
};

const addPost = async (req, res, next) => {
    try {
        const newPost = await postService.addPost(req.body);
        ApiResponse.success(res, 'Post added successfully', newPost, 201);
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getPosts,
    addPost
};