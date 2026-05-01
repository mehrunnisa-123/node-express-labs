const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Welcome to my Express website!');
});
app.get('/contact', (req, res) => {
    res.json({
        email: "mehrunnisa@example.com",
        phone: "0300-1234567"
    });
});
app.get('/student/:rollno', (req, res) => {
    const roll = req.params.rollno; 
    res.json({
        message: 'Student found',
        rollNumber: roll
    });
});
app.get('/courses', (req, res) => {
    const myCourses = ["Web Technologies", "Database Systems", "Operating Systems"];
    res.json(myCourses);
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});