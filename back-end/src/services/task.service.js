const { v4: uuidv4 } = require('uuid');
const apiError = require('../utils/apiError');

const newId = uuidv4();


function createTaskService({taskRepo}) {
    return {
        async getAllTask() {
            return await taskRepo.findAll();
        },

        async getTaskrById(id) {
            const task = await taskRepo.findById(id);
            if (!task) throw apiError(404, "NOT_FOUND", "Task tidak ada");
            return task;
        },

        async createNewTask(data) {
            const taskData = { ...data};

            return await taskRepo.create(taskData);
        },

        async updateTask(id, newData, userId) {
            const currentTask = await taskRepo.findById(id);
            if (!currentTask) throw apiError(404, "NOT_FOUND", "User tidak ada");
            if (currentTask.author.id !== userId) {
                throw apiError(403, "FORBIDDEN", "Anda tidak berhak mengupdate task ini");
            }

            return await taskRepo.update(id, newData);
        },

        async deleteUser(id) {
            const deleted = await taskRepo.remove(id);
            if (!deleted) throw apiError(404, "NOT_FOUND", "Delete gagal, user tidak ada");
            return true;
        }
    };
}

module.exports = createTaskService;