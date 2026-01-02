const { v4: uuidv4 } = require('uuid');
const apiError = require('../utils/apiError');

const newId = uuidv4();


function createUserService({userRepo}) {
    return {
        async getAllUsers() {
            return await userRepo.findAll();
        },

        async getUserById(id) {
            const user = await userRepo.findById(id);
            if (!user) throw apiError(404, "NOT_FOUND", "User not found");
            return user;
        },

        async createNewUser(data) {
            const userData = { ...data};
            return await userRepo.create(userData);
        },

        async updateUser(id, newData) {
            const currentUser = await userRepo.findById(id);
            if (!currentUser) throw apiError(404, "NOT_FOUND", "User not found");

            return await userRepo.update(id, newData);
        },

        async deleteUser(id) {
            const deleted = await userRepo.remove(id);
            if (!deleted) throw apiError(404, "NOT_FOUND", "Delete Failed, user not found");
            return true;
        }
    };
}

module.exports = createUserService;