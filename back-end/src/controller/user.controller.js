

const logger = require('../utils/logger.js')

function createUserController({ userService }) {
    return {
        getUsers: async (req, res, next) => {
            try {
                const data = await userService.getAllUsers();
                res.status(200).json({ success: true, message: "Get data success", data });
            } catch (error) { next(error); }
        },

        getUserById: async (req, res, next) => {
            try {
                const data = await userService.getUserById(req.params.id);
                res.status(200).json({ success: true, data });
            } catch (error) { next(error); }
        },

        createUser: async (req, res, next) => {
            try {
                const data = await userService.createNewUser(req.body);
                res.status(201).json({ success: true, message: "Create success", data });
            } catch (error) { next(error); }
        },

        updateUser: async (req, res, next) => {
            try {
                const data = await userService.updateUser(req.params.id, req.body);
                res.status(200).json({ success: true, message: "Update success", data });
            } catch (error) { next(error); }
        },

        deleteUser: async (req, res, next) => {
            try {
                const result = await userService.deleteUser(req.params.id);
                res.status(200).json({ success: true, message: `Ticket deleted`, deleted: result });
            } catch (error) { next(error); }
        }
    };
}

module.exports = createUserController