

const logger = require('../utils/logger.js')

function createTaskController({ taskService }) {
    return {
        getTasks: async (req, res, next) => {
            try {
                const data = await taskService.getAllTask();
                res.status(200).json({ success: true, message: "Get data success", data });
            } catch (error) { next(error); }
        },

        getTaskById: async (req, res, next) => {
            try {
                const data = await taskService.getTaskById(req.params.id);
                res.status(200).json({ success: true, data });
            } catch (error) { next(error); }
        },

        createTask: async (req, res, next) => {
            try {
                const data = await taskService.createNewTask({
                    ...req.body,
                    userId: req.user.id
                });
                res.status(201).json({ success: true, message: "Create success", data });
            } catch (error) { next(error); }
        },

        updateTask: async (req, res, next) => {
            try {
                const data = await taskService.updateTask(req.params.id, req.body, req.user.id, );
                res.status(200).json({ success: true, message: "Update success", data });
            } catch (error) { next(error); }
        },

        deleteTask: async (req, res, next) => {
            try {
                const result = await taskService.deleteTask(req.params.id);
                res.status(200).json({ success: true, message: `Ticket deleted`, deleted: result });
            } catch (error) { next(error); }
        }
    };
}

module.exports = createTaskController