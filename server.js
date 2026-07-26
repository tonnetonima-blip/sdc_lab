const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");

const app = express();
const bcrypt = require('bcrypt');
const saltRounds = 10;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/Details", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "show_input.html"));
});

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "student_info",
});

db.connect((err) => {
  if (err) {
    console.error("Error connecting to database:", err);
    return;
  }
  console.log("Connected to MySQL database");
}); 

app.post("/create-profile", (req, res) => {
  const { first_name, last_name, department, id_no, session, semester, blood_group, date_of_birth, mobile_no, email, password,
    permanent_address, present_address } = req.body;
  console.log(req.body);
  bcrypt.hash(password, saltRounds, (err, hashedPassword) => {
    if (err) {
      console.error("Error hashing password:", err);
      return res.status(500).json({ error: "Failed to hash password" });
    } else {
      const query = "INSERT INTO profiles (first_name, last_name, department, id_no, session, semester, blood_group, date_of_birth, mobile_no, email, password, permanent_address, present_address) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
      db.query(query, [first_name, last_name, department, id_no, session, semester, blood_group, date_of_birth, mobile_no, email, hashedPassword, permanent_address, present_address], (err, result) => {
        if (err) {
          console.log("Error inserting data into database:", err);
          res.status(500).send({ error: "Failed to create profile" });
        } else {
          console.log("Data inserted successfully!");
          res.status(200).send({ message: "Data inserted successfully!" });
        }
      });
    }
  });
  
});

app.get("/getStudent_info", (req, res) => {
  const query = "SELECT * FROM profiles"; 
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching profiles:", err);
      res.status(500).send({ error: "error fetching data from the database" });
    } else {
      res.status(200).json(results);
     
    }
  });
}); 





const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});