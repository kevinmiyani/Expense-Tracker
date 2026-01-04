const usersController = require("../controllers/usersController");
const express = require('express');
const { jwtMiddleware } = require('../config/jwt');

const router = express.Router();

router.get('/all', usersController.getAllUsers);
router.get('/', jwtMiddleware, usersController.getUserById);
router.get('/friends', jwtMiddleware, usersController.getFriendsByUserId);
router.get('/friends/:uniqueId', jwtMiddleware, usersController.getUserByFriendId);

router.post('/login', usersController.userLogin);

router.patch('/friends', jwtMiddleware, usersController.manageFriendList);

router.delete('/', jwtMiddleware, usersController.deleteUserById);

module.exports = router;