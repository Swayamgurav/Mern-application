const mongoose = require('mongoose');

const connectDB = () => {
    mongoose.connect("mongodb://127.0.0.1:27017/Movies")
        .then(() => {
            console.log("MongoDB Connected Successfully");
        })
        .catch((error) => {
           
            console.error(error);
        });
};

module.exports = connectDB;