const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware to parse JSON bodies
app.use(express.json());
app.use(cors());

// Import routers
const usersRouter = require('./routes/users');
const productsRouter = require('./routes/products');
const streamsRouter = require('./routes/streams');

// Use routers
app.use('/api/users', usersRouter);
app.use('/api/products', productsRouter);
app.use('/api/streams', streamsRouter);

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the API' });
});




// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});