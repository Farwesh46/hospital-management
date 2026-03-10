const express = require('express');
const sequelize = require('./config/database');

require('./models/doctor');
require('./models/patient');
require('./models/prescription');

const app = express();
app.use(express.json());

sequelize.sync({ alter: true })
  .then(() => {
    console.log("✅ Database connected & tables created");
  })
  .catch(err => console.log(err));

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});