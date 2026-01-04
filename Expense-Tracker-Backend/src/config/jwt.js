const jwt = require('jsonwebtoken');
const env = require('./env');

const secretKey = env.JWT_SECRET_KEY;

const createToken = (data) => jwt.sign({ data }, secretKey);

const verifyToken = (token) => jwt.verify(token, secretKey).data;

const jwtMiddleware = (req, res, next) => {
    try {
        const token = req.headers.authorization;
        if (typeof token === 'undefined') {
            return res.send({
                success: false,
                message: 'Invalid token',
            })
        }

        const jwtToken = token.split(' ')[1];
        if (typeof jwtToken === 'undefined') {
            return res.send({
                success: false,
                message: 'Invalid token',
            })
        }

        const data = verifyToken(jwtToken);

        req.data = data;
        next();
    } catch (error) {
        res.send({
            success: false,
            message: 'Invalid token',
        })
    }
}

module.exports = { createToken, verifyToken, jwtMiddleware };