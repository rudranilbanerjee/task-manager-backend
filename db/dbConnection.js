    const mongoose = require('mongoose');
    const uri = process.env.MONGODB_URI;
    async function connectToMongoDatabase() {
      try {
        await mongoose.connect('mongodb://localhost:27017/task-manager', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        })
        console.log("Connected to MongoDB with Mongoose!");
      } catch (error) {
        console.error("Error connecting to MongoDB with Mongoose:", error);
      }
    }

    module.exports = connectToMongoDatabase;