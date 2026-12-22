const express = require ('express');
const app = express()
app.use(express.json());
let employees = [
    { id: 1, name: "Divyanshu", salary: 35000 },
    { id: 2, name: "Dhananjay", salary: 30000 },
    { id: 3, name: "Ansh", salary: 37000 },
];

app.get('/employees', (req, res) => {
    res.json(employees);
});

app.post('/employees', (req, res) => {
    employees.push(req.body);
    res.send("Employee added successfully");
});

app.put('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const employee = employees.find(e => e.id === id);

    if (employee) {
        employee.name = req.body.name;
        employee.salary = req.body.salary;
        res.send("Employee updated successfully");
    } else {
        res.status(404).send("Employee not found");
    }
});

app.delete('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);
    employees = employees.filter(e => e.id !== id);
    res.send("Employee deleted successfully");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

