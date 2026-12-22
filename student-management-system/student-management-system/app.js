const fs = require("fs");
const path = require("path");
const readline = require("readline");

// 1. Data folder aur JSON file ka path
const dataDirectory = path.join(__dirname, "data");
const filePath = path.join(dataDirectory, "students.json");

// 2. Data folder nahi hai to create karo
if (!fs.existsSync(dataDirectory)) {
    fs.mkdirSync(dataDirectory, { recursive: true });
}

// 3. JSON file nahi hai to empty array ke saath create karo
if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]", "utf8");
}

// 4. Terminal input/output interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 5. JSON file se students read karna
function getStudents() {
    try {
        const data = fs.readFileSync(filePath, "utf8");
        return JSON.parse(data);
    } catch (error) {
        console.log("Could not read student data:", error.message);
        return [];
    }
}

// 6. Students ko JSON file mein save karna
function saveStudents(students) {
    fs.writeFileSync(filePath, JSON.stringify(students, null, 2), "utf8");
}

// 7. Naya student add karna
function addStudent() {
    rl.question("Enter student name: ", (name) => {
        rl.question("Enter student age: ", (ageInput) => {
            const age = Number(ageInput);

            if (!name.trim() || !Number.isInteger(age) || age <= 0) {
                console.log("Enter a valid name and positive whole-number age.");
                return showMenu();
            }

            const students = getStudents();

            students.push({
                id: Date.now(),
                name: name.trim(),
                age: age
            });

            saveStudents(students);
            console.log("Student added successfully!");
            showMenu();
        });
    });
}

// 8. Sabhi students dekhna
function viewStudents() {
    const students = getStudents();

    if (students.length === 0) {
        console.log("No students found.");
    } else {
        console.log("\nStudent List:");

        students.forEach((student) => {
            console.log(
                `ID: ${student.id} | Name: ${student.name} | Age: ${student.age}`
            );
        });
    }

    showMenu();
}

// 9. Student ko naam se search karna
function searchStudent() {
    rl.question("Enter student name to search: ", (name) => {
        const student = getStudents().find(
            (item) => item.name.toLowerCase() === name.trim().toLowerCase()
        );

        if (student) {
            console.log("Student found:");
            console.log(student);
        } else {
            console.log("Student not found.");
        }

        showMenu();
    });
}

// 10. Student ko ID se delete karna
function deleteStudent() {
    rl.question("Enter student ID to delete: ", (idInput) => {
        const id = Number(idInput);
        const students = getStudents();
        const filtered = students.filter((student) => student.id !== id);

        if (filtered.length === students.length) {
            console.log("Student ID not found.");
        } else {
            saveStudents(filtered);
            console.log("Student deleted successfully!");
        }

        showMenu();
    });
}

// 11. Main menu
function showMenu() {
    console.log(`
===== STUDENT MANAGEMENT SYSTEM =====
1. Add Student
2. View Students
3. Search Student
4. Delete Student
5. Exit
`);

    rl.question("Choose an option: ", (choice) => {
        switch (choice) {
            case "1":
                return addStudent();
            case "2":
                return viewStudents();
            case "3":
                return searchStudent();
            case "4":
                return deleteStudent();
            case "5":
                console.log("Thank you!");
                return rl.close();
            default:
                console.log("Invalid option.");
                return showMenu();
        }
    });
}

// 12. Application start
showMenu();
