const mongoose = require('mongoose');

const userScheme = new mongoose.Schema({
    name: { type: String, require: true },
    email: { type: String, require: true },
    image: { type: String, },
    uniqueId: { type: String, require: true },
    friends: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Users' }],
    active: { type: Boolean, default: true },
}, { timestamps: true, })

module.exports = mongoose.model('Users', userScheme)