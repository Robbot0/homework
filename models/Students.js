const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minLength: 2,
        trim: true
    },
    age: {
        type: Number,
        required: true,
        min: 1,
        max: 120,
        validate: {
            validator: function (value) {
                return value !== 13;
            },
            message: "Age 13 is not allowed (custom rule example)"
        }
    }
})

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;