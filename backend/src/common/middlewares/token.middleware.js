const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();


function verifyToken(req, res, next) {
    const bearerHeader = req.header('Authorization');

    if (!bearerHeader) {
        return res.status(401).json({ message: 'No token provided' });
    }

    const token = bearerHeader.split(' ')[1];

    try {
        const verified = jwt.verify(token, process.env.SECRET_JWT);
        req.user = verified;
                
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
}

module.exports = verifyToken;