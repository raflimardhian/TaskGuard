function createUserRepository({ db }) {
    return {
        async findAll() {
        return await db.user.findMany({
            include: {
                tasks: true 
            }
        });
        },
        async findById(id) {
        // TODO 1.2: Find a user by ID
            const user = await db.user.findUnique({
                where: {
                    id: Number(id),
                },
                include: {
                    tickets: { 
                        select: {
                            id: true,
                            title: true,
                            status:true,
                            description:true
                        }
                    }
                }
            });
            return user
        },

        async findByUsername(username) {
        // TODO 1.3: Find a user by Username
            const user = await db.user.findUnique({
                where: {
                    username: username,
                },
            });
            return user
        },

        async create(user) {
            const newUser = await db.user.create({
                data:{
                    username: user.username,
                    password: user.password                }   
            })
            
            return newUser;
        },

        async update(id, data) {
        // TODO 1.5: Update a user by ID
            const updatedUser = await db.user.update({
                where:{
                    id: Number(id)
                },
                data:{
                    username: data.username
                }
            })
            return updatedUser
        },

        async remove(id) {
        // TODO 1.6: Remove a user by ID
            const deletedUser = await db.user.delete({
                where:{
                    id:Number(id)
                }
            })
            return deletedUser
        }
    };
}

module.exports = createUserRepository