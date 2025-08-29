const express = require("express");
const { getAllTasks, getTaskById, createTask, updateTask, deleteTask, taskStatusUpdate, bulkDeleteTasks, bulkCreateTasks, taskStats, searchTasks, } = require("../controller/taskController");
const { validate } = require("../middlewares/taskMiddleware");
const { updateTaskSchema, deleteTaskSchema, bulkCreateTasksSchema, createTaskSchema } = require("../schemas/taskSchemas");
const router = express.Router();

// Defines the base url
router.get('/tasks', getAllTasks);

router.get('/tasks/:id', getTaskById);

router.post('/tasks', validate(createTaskSchema), createTask);

router.put('/tasks/:id', validate(updateTaskSchema), updateTask);

router.delete('/tasks/:id', validate(deleteTaskSchema), deleteTask);

router.get('/tasks/stats', taskStats);

router.patch('/tasks/:id/status', taskStatusUpdate);

router.delete('/tasks', bulkDeleteTasks);

router.get('/tasks/search', searchTasks);

router.post('/tasks/bulk', validate(bulkCreateTasksSchema), bulkCreateTasks);


module.exports = router;