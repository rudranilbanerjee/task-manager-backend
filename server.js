const db = require('./db/dbConnection');
const routes = require('./routes/index')
const cors = require('cors');
const express = require('express');
const app = express();
app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api',routes);
db()
app.listen(3000, () => {
  console.log('Server running on port 3000');
});