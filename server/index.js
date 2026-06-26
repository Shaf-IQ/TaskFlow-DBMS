const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'Active', message: 'TaskFlow API is running' });
});

app.listen(PORT, () => {
    console.log(`Server initialized on port ${PORT}`);
});