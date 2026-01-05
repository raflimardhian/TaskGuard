const checkROle = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ 
                success: false, 
                message: "Unauthorized: Anda belum login" 
            });
        }

        if (allowedRoles.includes(req.user.role)) {
            next();
        } else {
            res.status(403).json({ 
                success: false, 
                message: `Forbidden: Anda tidak diizinkan` 
            });
        }
    };
};

module.exports = checkROle;