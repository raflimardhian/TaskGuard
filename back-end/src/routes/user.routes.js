var express = require('express');
var router = express.Router();
const checkData = require('../middleware/CheckData')
const createSchema = require('../validation/validation.schema')


module.exports = function createUserRoutes({ userController, authMiddleware, checkRole}) {
    const router = express.Router();

    router.get('/', authMiddleware,checkRole(['admin','superadmin']), userController.getUsers);
    router.post('/', authMiddleware, userController.createUser);
    router.get('/:id',  userController.getUserById);
    router.put('/:id', authMiddleware,checkRole(['admin', 'superadmin']), userController.updateUser);
    router.delete('/:id', authMiddleware,checkRole(['admin', 'superadmin']), userController.deleteUser);


    router.use((err, req, res, next) => {
        const statusCode = err.status || 500;
        res.status(statusCode).json({
        success: false,
        error: err.code || "INTERNAL_SERVER_ERROR",
        message: err.message || "An unexpected error occurred"
        });
    });
    return router;
};

