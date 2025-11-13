const mysql = require('mysql2')
const express = require('express')
const cors = require('cors')

const portNo = 1234;
const app = express()

app.use(express.json())
app.use(cors())


const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root123',   
    database: 'aptech_inventory'
});

con.connect((err) => err == null ? console.log("Connected") : console.log(err.message))


const getAll = "SELECT * FROM laptop_inventory ORDER BY laptop_id DESC";
const insertData = "INSERT INTO laptop_inventory (brand_name, model_name, serial_no, peripherals) VALUES (?, ?, ?, ?)";
const deleteData = "DELETE FROM laptop_inventory WHERE laptop_id = ?";


app.get('/laptops', (req, res) => {
    con.query(getAll, (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.post('/laptops', (req, res) => {
    const { brand_name, model_name, serial_no, peripherals } = req.body;
    con.query(insertData, [brand_name, model_name, serial_no, peripherals], (err) => {
        if (err) return res.status(503).json({ error: err.message });
        res.json({ message: " Laptop added successfully!" });
    });
});


app.delete('/laptops/:id', (req, res) => {
    const { id } = req.params;
    con.query(deleteData, [id], (err) => {
        if (err) return res.status(505).json({ error: err.message });
        res.json({ message: " Laptop deleted successfully!" });
    });
});

app.listen(portNo, () => {
    console.log(`Server running on port ${portNo}`)
});
