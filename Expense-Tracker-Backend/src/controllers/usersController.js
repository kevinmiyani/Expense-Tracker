const mongoose = require('mongoose');
const User = require('../models/users');
const Wallet = require('../models/wallets');

const { randomInt } = require('crypto');
const { createToken } = require('../config/jwt');

const generateExpenseTrackerId = () => {
    const randomNumber = randomInt(0, 1_000_000_000);
    const padded = randomNumber.toString().padStart(9, '0');
    return `USEXP${padded}`;
};

exports.userLogin = async (req, res) => {
    const {
        name,
        image,
        email,
    } = req.body;

    try {
        let user = await User.findOne({ email: email, active: true });

        if (!user?.email) {
            let uniqueId = generateExpenseTrackerId();

            while ((await User.find({ uniqueId: uniqueId })).length > 0) uniqueId = generateExpenseTrackerId();

            const data = new User({
                name,
                image,
                email,
                uniqueId,
            });

            user = await data.save();
            await new Wallet({
                user: user?._id,
                name: 'Cash',
            }).save();
        } else {
            user = await User.findByIdAndUpdate({ _id: user?._id, }, { name, image }, { new: true });
        }

        const token = createToken(user);

        res.status(200).json({ data: user, token, message: 'Success', status: true })
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while login with user', status: false, message: 'Failed', });
    }
}

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        res.status(200).json({ data: users, message: 'Success', status: true })
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while fetching the users', status: false, message: 'Failed', });
    }
}

exports.getUserById = async (req, res) => {
    try {
        const id = req?.data?._id;
        const user = await User.findById(id);
        res.status(200).json({ data: user, message: 'Success', status: true })
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while fetching the user', status: false, message: 'Failed', });
    }
}

exports.getUserByFriendId = async (req, res) => {
    try {
        const id = req?.data?._id;

        const { uniqueId } = req?.params;

        const query = mongoose.Types.ObjectId.isValid(uniqueId) ? { _id: uniqueId } : { uniqueId };

        const user = await User.findOne(query, { name: 1, email: 1, image: 1, uniqueId: 1, active: 1, friends: 1 });

        const isFriend = user?.friends?.some((user) => user == id);

        res.status(200).json({ data: { ...user?._doc, isFriend }, message: 'Success', status: true })
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'An error occurred while fetching the friend user', status: false, message: 'Failed', });
    }
}

exports.getFriendsByUserId = async (req, res) => {
    try {
        const id = req?.data?._id;
        const user = await User.findById(id).populate({
            path: 'friends',
            select: 'name email image uniqueId active',
            options: { sort: { active: -1, name: 1 } }
        });

        const data = (user?.friends || []).map((info) => ({ ...info?._doc, isFriend: true }))

        res.status(200).json({ data: data, message: 'Success', status: true })
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while fetching friends of user', status: false, message: 'Failed', });
    }
}

exports.manageFriendList = async (req, res) => {
    const id = req?.data?._id;

    const {
        friendId,
        type,
    } = req.body;

    try {

        if (!friendId) return res.status(200).json({
            status: false,
            message: 'friendId is require.',
        });

        if (friendId == id) {
            return res.status(200).json({
                status: false,
                message: 'friendId must be diffrent from current user.',
            })
        }

        let friendUser = await User.find({ _id: friendId });

        if (friendUser?.length <= 0) {
            return res.status(200).json({
                status: false,
                message: 'User is not found with given friend id.',
            });
        }

        if (friendUser?.active === false) {
            return res.status(200).json({
                status: false,
                message: 'Active user not found with given friend id.',
            });
        }

        if (type === 'remove') {
            const user = await User.findByIdAndUpdate({ _id: id, }, { $pull: { friends: friendId } }, { new: true });
            friendUser = await User.findByIdAndUpdate({ _id: friendId, }, { $pull: { friends: id } }, { new: true });

            req.io.to(id).emit('friend-list-changes', user);
            req.io.to(friendId).emit('friend-list-changes', friendUser);

            res.status(200).json({ data: user, message: `${friendUser?.name} removed from your friend list.`, status: true });
        } else {
            const user = await User.findByIdAndUpdate({ _id: id, }, { $addToSet: { friends: friendId } }, { new: true });
            friendUser = await User.findByIdAndUpdate({ _id: friendId, }, { $addToSet: { friends: id } }, { new: true });

            req.io.to(id).emit('friend-list-changes', user);
            req.io.to(friendId).emit('friend-list-changes', friendUser);

            res.status(200).json({ data: user, message: `${friendUser?.name} add in your friend list.`, status: true });
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: 'An error occurred while managing friend list', status: false, message: 'Failed', });
    }
}

exports.deleteUserById = async (req, res) => {
    try {
        const id = req?.data?._id;
        const user = await User.findByIdAndUpdate({ _id: id }, { active: false }, { new: true });
        res.status(200).json({ data: user, message: 'Account deleted successfully.', status: true });
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while deleting the user', status: false, message: 'Failed', });
    }
}