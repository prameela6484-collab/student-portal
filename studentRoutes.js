const express = require("express");
const router = express.Router();
const Student = require("../models/Student");
const bcrypt = require("bcryptjs");

router.post("/register", async (req, res) => {
    try {
        const { name, email, password, course } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = new Student({
            name,
            email,
            password: hashedPassword,
            course
        });

        await student.save();

        res.json({ message: "Student Registered Successfully" });
    } catch (err) {
        res.status(500).json(err);
    }
});

router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const student = await Student.findOne({ email });

    if (!student) {
        return res.status(400).json({ message: "User Not Found" });
    }

    const isMatch = await bcrypt.compare(password, student.password);

    if (!isMatch) {
        return res.status(400).json({ message: "Invalid Password" });
    }

    res.json({
        message: "Login Successful",
        student
    });
});

module.exports = router;