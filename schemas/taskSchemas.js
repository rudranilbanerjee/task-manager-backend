    const Joi = require('joi');

    exports.createTaskSchema = Joi.object({
        title: Joi.string().min(3).max(100).required(),
        description: Joi.string().min(5).max(500).required(),
        priority: Joi.string().valid('low', 'medium', 'high').required()
    });


    exports.updateTaskSchema = Joi.object({
        title: Joi.string().min(3).max(100).optional(),
        description: Joi.string().min(5).max(500).optional(),
        priority: Joi.string().valid('low', 'medium', 'high').required()
    });

    exports.deleteTaskSchema = Joi.object({
        id: Joi.string().uuid().required()
    });

    exports.bulkCreateTasksSchema = Joi.array().items(exports.createTaskSchema);
