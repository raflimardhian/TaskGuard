const requestIdMiddleware = (req, res, next) => {
    req.requestId = crypto.randomUUID();
    next();
};

module.exports = requestIdMiddleware;