require('dotenv').config()
const cors = require('cors')

const express = require('express');
const app = express();
var cookieParser = require('cookie-parser');
const port =process.env.PORT || 4000;

const createSecurity = require('./src/utils/security')
const createAuthService = require('./src/services/auth.service')
const createUserService = require('./src/services/user.service')
const createTaskService = require('./src/services/task.service.js')
const createAuthController = require('./src/controller/auth.controller')
const createUserController = require('./src/controller/user.controller')
const createTaskController = require('./src/controller/task.controller')
const taskRouter = require('./src/routes/task.routes')
const AuthRoutes = require('./src/routes/auth.routes')
const usersRoutes = require('./src/routes/user.routes');
const createAuthMiddleware = require('./src/middleware/authentication');
const checkRole = require('./src/middleware/authorization')

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());


const prisma = require('./db.js')
const createUserRepository = require('./src/repositories/user.repositories.js')
const createTaskRepository = require('./src/repositories/task.repositories.js')

const taskRepo = createTaskRepository({ db:prisma });
const userRepo = createUserRepository({ db: prisma });
const security = createSecurity();

const taskService = createTaskService({taskRepo});
const authService = createAuthService({userRepo, security})
const userService = createUserService({userRepo, security})

const authController = createAuthController({authService})
const userController = createUserController({userService})
const taskController = createTaskController({taskService});

const authMiddleware  = createAuthMiddleware({security})

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))

app.use('/users', usersRoutes({userController,authMiddleware,checkRole}));
app.use('/auth', AuthRoutes({authController}))
app.use('/task', taskRouter({taskController,authMiddleware,checkRole}))

app.listen(port, () => {
});
