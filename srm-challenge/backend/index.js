const express = require('express');
const cors = require('cors');
const bfhlController = require('./controllers/bfhlController');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all routes
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// Main endpoint
app.post('/bfhl', bfhlController.processData);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
