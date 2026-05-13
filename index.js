const connectDB = require("./db/connect");
const Students = require("./models/Students");
const Courses = require("./models/Courses");

const run = async () => {
    await connectDB();

    const allCourses = await Courses.find();
    const allStudents = await Students.find();

    const command = process.argv[2];

    try {
        if (command === "add-course") {
            await Courses.create({
                title: process.argv[3],
                difficulty: process.argv[4],
                durationMonth: process.argv[5]
            });

            console.log("Course added");
        }

        if (command === "list-courses") {
            console.log(allCourses);
        }

        if (command === "list-all") {
            console.log(allCourses, allStudents)
        }

        if (command === "add-student") {
            await Students.create({
                name: process.argv[3],
                age: process.argv[4]
            });

            console.log("Student added");
        }

        if (command === "list-students") {
            console.log(allStudents);
        }

        if (command === "clearAll") {
            await Students.deleteMany();
            await Courses.deleteMany();
            console.log("Everything cleared.");
        }

        if (command === "clearStudents") {
            Students.deleteMany();
            console.log("Students cleared");
        }

        if (command === "clearCourses") {
            await Course.deleteMany();
            console.log("Courses cleared");
        }

    } catch (err) {
        console.log(err.message);
    }

    process.exit();
};

run();