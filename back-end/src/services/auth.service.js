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

        const token = {
            id: user.id,
            username: user.username,
            role: user.role || "user", 
        };

        const accessToken = security.generateAccessToken(token)
        const refreshToken = security.generateRefreshToken(token)

        return { accessToken, refreshToken, user: { id: user.id, username: user.username } };
        },

        async refreshToken(oldRefreshToken) {
        const decoded = security.verifyToken(oldRefreshToken);
        if (!decoded) {
            throw new Error('Invalid Refresh Token');
        }

        // In a real app, check DB for token reuse/revocation here.
        // For demo, just issue new pair properly.
        
        const payload = { 
            id: decoded.id, 
            username: decoded.username, 
            role: decoded.role 
        };

        const accessToken = security.generateAccessToken(payload);
        const refreshToken = security.generateRefreshToken(payload);

        return { accessToken, refreshToken };
        }
    };
}

module.exports = createAuthService