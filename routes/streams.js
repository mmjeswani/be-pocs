const express = require('express');
const router = express.Router();

router.get('/text', async (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  
  // const userMessage = req.body.message;
  
  // Simulate streaming response word by word
  const response = "This is a simulated streaming response from an AI assistant.";
  const words = response.split(' ');
  
  for (let i = 0; i < words.length; i++) {
    await new Promise(resolve => setTimeout(resolve, 100));
    res.write(words[i]);
  }
  
  res.write('data: [DONE]\n\n');
  res.end();
});

router.get('/json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Transfer-Encoding', 'chunked');
  
  const data = [
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
    { id: 3, name: 'Item 3' },
    { id: 4, name: 'Item 4' }
  ];
  
  res.write('[');
  
  data.forEach((item, index) => {
    setTimeout(() => {
      res.write(JSON.stringify(item));
      
      if (index < data.length - 1) {
        res.write(',');
      } else {
        res.write(']');
        res.end();
      }
    }, index * 1000);
  });
});

router.get('/array', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Transfer-Encoding', 'chunked');
  
//   const data = [
//     { id: 1, name: 'Alice', age: 25 },
//     { id: 2, name: 'Bob', age: 30 },
//     { id: 3, name: 'Charlie', age: 35 },
//     { id: 4, name: 'Diana', age: 28 },
//     { id: 5, name: 'Eve', age: 32 }
//   ];

    const data = Array.from({ length: 50 }, (_, i) => ({
        id: `${i + 1}`,
        label: `${i + 1} asdasdasd asd asdasdasasd asda sdasdasd asda sdasdasd asd`
    }));


  res.write('['); // Start array
  
  data.forEach((item, index) => {
    // Simulate delay for streaming effect
    setTimeout(() => {
      res.write(JSON.stringify(item));
      
      if (index < data.length - 1) {
        res.write(','); // Add comma between items
      } else {
        res.write(']'); // Close array
        res.end();
      }
    }, index * 500); // 500ms delay between items
  });
});

module.exports = router;