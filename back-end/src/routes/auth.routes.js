const express = require('express')
const checkData = require('../middleware/CheckData')
const {registerSchema, loginSchema} = require('../validation/validation.schema')


function createAuthRoutes({ authController }) {
    const router = express.Router();

    router.post('/register', checkData(registerSchema), authController.register);
    router.post('/login', checkData(loginSchema), authController.login);
    router.post('/refresh', authController.refresh);
    router.post('/logout', authController.logout);


    router.use((err, req, res, next) => {
        const statusCode = err.status || 500;
        res.status(statusCode).json({
            success: false,
            error: err.code || "INTERNAL_SERVER_ERROR",
            message: err.message || "An unexpected error occurred"
        });
    });
    return router;
    
}

module.exports = createAuthRoutes