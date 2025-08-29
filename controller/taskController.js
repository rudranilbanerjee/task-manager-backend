const { createTask, updateTask, deleteTask, getAllTasks, getTaskById, getTaskStats, deleteBulkTasksWithQuery, searchTasks, bulkCreateTasks } = require("../services/taskService");

    exports.getAllTasks = async(req, res) => {
        try{
            const tasks = await getAllTasks();
            res.status(200).json(tasks);
        }catch(err){
            console.error('Error fetching tasks:', err.message);
            res.status(500).json({ error: err.message });
        }
    };

    exports.getTaskById = async (req, res) => {
        const taskId = req.params.id;
        try {
            const task = await getTaskById(taskId);
            if (!task) {
                return res.status(404).json({ error: 'Task not found' });
            }
            res.status(200).json(task);
        } catch (err) {
            console.error('Error fetching task:', err.message);
            res.status(500).json({ error: err.message });
        }
    };

    exports.createTask = async (req, res) => {
        // Logic to create a new task
        try{
            console.log("Creating task:", req.body);
            const result = await createTask(req.body);
            return res.status(201).json(result);
        }catch(err){
            console.error('Error creating task:', err.message);
            return res.status(500).json({ error: err.message });
        }
    };

    exports.updateTask = async (req, res) => {
        const taskId = req.params.id;   
        try {
            const updatedTask = await updateTask(taskId, req.body);
            if (!updatedTask) {
                return res.status(404).json({ error: 'Task not found' });
            }
            res.status(200).json(updatedTask);
        } catch (err) {
            console.error('Error updating task:', err.message);
            res.status(500).json({ error: err.message });
        }
    };

    exports.deleteTask = async (req, res) => {
        const taskId = req.params.id;
        try {
            const deletedTask = await deleteTask(taskId);
            if (!deletedTask) {
                return res.status(404).json({ error: 'Task not found' });
            }
            res.status(204).send();
        } catch (err) {
            console.error('Error deleting task:', err.message);
            res.status(500).json({ error: err.message });
        }
    };

    exports.taskStats = async (req, res) => {
        try {
            const stats = await getTaskStats();
            res.status(200).json(stats);
        } catch (err) {
            console.error('Error fetching task statistics:', err.message);
            res.status(500).json({ error: err.message });
        }
    };

    exports.taskStatusUpdate = async (req, res) => {
        const taskId = req.params.id;
        try {
            const updatedTask = await updateTask(taskId, { status: 'completed' });
            if (!updatedTask) {
                return res.status(404).json({ error: 'Task not found' });
            }
            res.status(200).json(updatedTask);
        } catch (err) {
            console.error('Error updating task status:', err.message);
            res.status(500).json({ error: err.message });
        }
    };

    exports.bulkDeleteTasks = async (req, res) => {
        const query = req.query;
        try {
            const result = await deleteBulkTasksWithQuery(query);
            res.status(200).json(result);
        } catch (err) {
            console.error('Error deleting tasks:', err.message);
            res.status(500).json({ error: err.message });
        }
    };

    exports.searchTasks = async (req, res) => {
        const query = req.query;
        try {
            const tasks = await searchTasks(query);
            res.status(200).json(tasks);
        } catch (err) {
            console.error('Error searching tasks:', err.message);
            res.status(500).json({ error: err.message });
        }
    };

    exports.bulkCreateTasks = async (req, res) => {
        try {
            const tasks = await bulkCreateTasks(req.body);
            res.status(201).json(tasks);
        } catch (err) {
            console.error('Error creating tasks:', err.message);
            res.status(500).json({ error: err.message });
        }
    };
