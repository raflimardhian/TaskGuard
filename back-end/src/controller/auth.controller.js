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
                res.cookie('refreshToken', result.refreshToken, {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === 'production',
                    sameSite: 'strict',
                    maxAge: 7 * 24 * 60 * 60 * 1000
                });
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
        refresh: async (req, res, next) => {
        try {
            // TODO 3.3: Implement Refresh Token Rotation Strategy
            
            const refreshToken = req.cookies.refreshToken;
            if (!refreshToken) {
                return res.status(401).json({ success: false, message: 'No Refresh Token' });
            }

            const result = await authService.refreshToken(refreshToken);

            // Analyze: Rotation - Update the cookie
            res.cookie('refreshToken', result.refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 7 * 24 * 60 * 60 * 1000
            });

            res.json({
            success: true,
            data: { accessToken: result.accessToken }
            });
            
            
            // return res.status(501).json({ message: "Not Implemented Yet" });
            return res.status(501).json({ message: "Not Implemented Yet" });
        } catch (err) {
            logger.error(`Refresh error: ${err.message}`);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
        },
    };
}

module.exports = createAuthController