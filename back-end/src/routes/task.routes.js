var express = require('express');
var router = express.Router();
const checkData = require('../middleware/CheckData')
const createSchema = require('../validation/validation.schema')


module.exports = function createUserRoutes({ taskController, authMiddleware}) {
    const router = express.Router();

    router.get('/',  taskController.getTasks);
    router.post('/', authMiddleware, taskController.createTask);
    router.get('/:id', authMiddleware, taskController.getTaskById);
    router.put('/:id', authMiddleware, taskController.updateTask);
    router.delete('/:id', authMiddleware, taskController.deleteTask);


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

