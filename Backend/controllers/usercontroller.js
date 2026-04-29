const bcrypt = require('bcrypt');
const users = require('../models/usermodel');

exports.getRegister = (req, resp) => {
    resp.render('register');
};

exports.postRegister = async (req, resp) => {
    try {
        const { uname, password } = req.body;

        const existinguser = await users.findOne({ uname });

        if (existinguser) {
            return resp.send("User already Exists");
        }

        const hashedpassword = await bcrypt.hash(password, 10);

        await users.create({
            uname,
            password: hashedpassword
        });

        resp.send("User Registered Successfully");

    } catch (error) {
        resp.status(500).send("Registration Error");
    }
};

exports.postLogin = async (req, resp) => {
    try {
        const { uname, password } = req.body;

        const user = await users.findOne({uname});
        if (!user) {
            resp.send("Invalid username or password")
            
        }

        const ismatch = await bcry

        resp.send("Login Successful");

    } catch (error) {
        resp.status(500).send("Login Error");
    }
};

exports.logout = async (req, resp) => {
    req.session.destroy((err) => {
        if (err) {
            return resp.send("Error Logging Out");
        }
        resp.send("Logged Out Successfully");
    });
};