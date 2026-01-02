function createTaskRepository({ db }) {
    return {
        async findAll() {
        return await db.task.findMany({
            include: {
                author: true 
            }
        });
        },
        async findById(id) {
        // TODO 1.2: Find a task by ID
            const task = await db.task.findUnique({
                where: {
                    id: Number(id),
                },
                include: {
                    author:{
                        select:{
                            id: true,
                            username: true
                        }
                    }
                }
            });
            return task
        },

        // async findByUsername(username) {
        // // TODO 1.3: Find a user by Username
        //     const user = await db.user.findUnique({
        //         where: {
        //             username: username,
        //         },
        //     });
        //     return user
        // },

        async create(task) {
            const newTask = await db.task.create({
                data:{
                    title: task.title,
                    description: task.description,
                    dueDate: task.dueDate,
                    isCompleted: task.isCompleted || false,
                    author: {
                        connect:{
                            id: Number(task.userId)
                        }
                    }
                }
            })
            
            return newTask;
        },

        async update(id, data) {
        // TODO 1.5: Update a user by ID
            const updatedTask = await db.task.update({
                where: {
                    id: Number(id),
            },
            data: {
                title: data.title,
                description: data.description,
                isCompleted: data.isCompleted,
                dueDate: data.dueDate,
            },
        });
        return updatedTask;
        },

        async remove(id) {
        // TODO 1.6: Remove a user by ID
            const deletedUser = await db.task.delete({
                where:{
                    id:Number(id)
                }
            })
            return deletedUser
        }
    };
}

module.exports = createTaskRepository