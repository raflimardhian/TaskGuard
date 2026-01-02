
const logger = require('../utils/logger.js')

function createAuthMiddleware({ security }) {
    return (req, res, next) => {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

        if (!token) {
        return res.status(401).json({ success: false, message: 'Access Denied: No Token Provided' });
        }

        try {
        const verified = security.verifyToken(token);
        req.user = verified;
        next();
        } catch (err) {
        logger.error(`Invalid Token: ${err.message}`);
        res.status(403).json({ success: false, message: 'Invalid Token' });
        }
    };
};

module.exports =createAuthMiddleware