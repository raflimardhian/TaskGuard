const Joi = require('joi');

const createSchema = Joi.object({
    title: Joi.string().min(5).max(15).required(),
    description: Joi.string().min(5).max(10).required(),
    priority: Joi.string().valid('low', 'medium', 'high').required(),
    status: Joi.string().valid('open', 'closed').required(),
});

const registerSchema = Joi.object({
    username: Joi.string().min(2).required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().optional()
});

const loginSchema = Joi.object({
    username: Joi.string().required(),
    password: Joi.string().required()
});

module.exports =  {createSchema, registerSchema, loginSchema} ;