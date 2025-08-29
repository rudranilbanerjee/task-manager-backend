    const { required } = require('joi');
const mongoose = require('mongoose');

    // Define the schema for your collection
    const taskSchema = new mongoose.Schema({
        title: { type: String, required: true },
        description: { type: String, required: true },
        status: { type: String, enum: ['pending', 'in-progress', 'completed'], default: 'pending' },
        priority: { type: String, enum: ['low', 'medium', 'high'], required:true },
        createdAt: { type: Date, default: Date.now },
        updatedAt: { type: Date, default: Date.now }
    });

    // Create a Mongoose model from the schema
    const Task = mongoose.model('Task', taskSchema);
  
    // Export the model
    module.exports = Task;