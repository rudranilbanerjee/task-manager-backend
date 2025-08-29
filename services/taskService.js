    const Task = require('./../models/taskSchema') // Adjust path as needed

    module.exports.getTaskById = async function (id) {
        try {
            const task = await Task.findById(id);
            return task;
        } catch (error) {
            console.error('Error fetching task by ID:', error.message);
            throw new Error('Failed to fetch task');
        }
    };

    module.exports.getAllTasks = async function () {
        try {
            const tasks = await Task.find();
            return tasks;
        } catch (error) {
            console.error('Error fetching tasks:', error.message);
            throw new Error('Failed to fetch tasks');
        }
    };

    module.exports.createTask = async function (data) {
        try {
            const newTask = new Task({
                ...data,
                status: 'pending',
            });
            const result = await newTask.save();
            return result;
        } catch (error) {
            console.error('Error saving task:', error.message);
            throw new Error('Failed to create task');
        }
    }

    module.exports.updateTask = async function (id, data) {
        try {
            const updatedTask = await Task.findByIdAndUpdate(id, data, { new: true });
            return updatedTask;
        } catch (error) {
            console.error('Error updating task:', error.message);
            throw new Error('Failed to update task');
        }
    };

    module.exports.deleteTask = async function (id) {
        try {
            const deletedTask = await Task.findByIdAndDelete(id);
            return deletedTask;
        } catch (error) {
            console.error('Error deleting task:', error.message);
            throw new Error('Failed to delete task');
        }
    };

    module.exports.getTaskStats = async function () {
        try {
            const totalTasks = await Task.countDocuments();
            const completedTasks = await Task.countDocuments({ status: 'completed' });
            return { totalTasks, completedTasks };
        } catch (error) {
            console.error('Error fetching task statistics:', error.message);
            throw new Error('Failed to fetch task statistics');
        }
    };

    module.exports.deleteBulkTasksWithQuery = async function (query) {
        try {
            const result = await Task.deleteMany(query);
            return result;
        } catch (error) {
            console.error('Error deleting tasks with query:', error.message);
            throw new Error('Failed to delete tasks');
        }
    };

    module.exports.searchTasks = async function (query) {
        try {
            const tasks = await Task.find(query);
            return tasks;
        } catch (error) {
            console.error('Error searching tasks:', error.message);
            throw new Error('Failed to search tasks');
        }
    };


    module.exports.bulkCreateTasks = async function (tasks) {
        try {
            const result = await Task.insertMany(tasks);
            return result;
        } catch (error) {
            console.error('Error creating tasks in bulk:', error.message);
            throw new Error('Failed to create tasks in bulk');
        }
    };
