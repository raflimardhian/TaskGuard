function createAuthService({ userRepo, security }) {
    return {
        async register(userData) {
        const existingUser = await userRepo.findByUsername(userData.username);
        if (existingUser) {
            throw new Error("Username already exists");
        }

        const hashedPassword = await security.hashPassword(userData.password);

        const newUser = await userRepo.create({
            ...userData,
            password: hashedPassword
        });

        return { id: newUser.id, username: newUser.username };
        },

        async login(username, password) {
        const user = await userRepo.findByUsername(username);
        if (!user) {
            throw new Error("Wrong username");
        }

        const isMatch = await security.verifyPassword(password, user.password);
        if (!isMatch) {
            throw new Error("Wrong Password");
        }

        const token = security.generateToken({
            id: user.id,
            username: user.username,
            role: user.role || "user", 
        });

        return { token, user: { id: user.id, username: user.username } };
        },
    };
}

module.exports = createAuthService