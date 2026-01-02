const logger = require('../utils/logger.js')

function createAuthController({ authService }) {
    return {
        register: async (req, res, next) => {
        try {
            const newUser = await authService.register(req.body);
            logger.info(`User registered: ${newUser.username}`);
            res.status(201).json({
                success: true,
                message: "User registered successfully",
                data: newUser,
            });
        } catch (err) {
            logger.error(`Registration error: ${err.message}`);
            res.status(400).json({ success: false, message: err.message });
        }
        },

        login: async (req, res, next) => {
            try {
                const { username, password } = req.body;
                const result = await authService.login(username, password);
                logger.info(`User logged in: ${username}`);
                res.json({
                    success: true,
                    data: result,
                });
            } catch (err) {
                logger.error(`Login failed for ${req.body.username}: ${err.message}`);
                res.status(401).json({ success: false, message: err.message });
            }
        },
        logout: async (req, res) => {
            try {
                res.clearCookie("token", {
                    httpOnly: true,
                    path: "/", 
                    sameSite: 'strict'
                });

                logger.info(`User logged out`);
                
                return res.status(200).json({
                    success: true,
                    message: "Logged out successfully"
                });
            } catch (err) {
                logger.error(`Logout error: ${err.message}`);
                res.status(500).json({ success: false, message: "Internal Server Error" });
            }
        },
    };
}

module.exports = createAuthController