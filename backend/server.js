require('dotenv').config();
const express = require('express');
const leadsRoute = require('./routes/leads');
const aiRoute = require('./routes/ai');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Lead Manager API is running');
});

const PORT = process.env.PORT || 5000;
app.use('/api/leads', leadsRoute);
app.use('/api/ai', aiRoute);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});