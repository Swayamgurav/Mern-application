const express = require('express');
const cors = require('cors');
const connectDB = require('./db_config/db');
const movieRoutes = require('./routes/movierouter');
const userRoutes = require('./routes/userrouter'); 

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/movies', movieRoutes);
app.use('/users', userRoutes); 


app.listen(4000, () => {
    console.log('Server is running on port 4000');
});