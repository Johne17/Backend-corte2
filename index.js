const express = require("express");
const app = express();
const port = 3000;
const users = require('./data/users');

app.use(express.json());

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  next();
});

// http://localhost:3000/users
app.get('/users', (req, res) => {
  res.json({
    message: 'Usuarios',
    timestamp: new Date().toISOString(),
    status: 'success',
    users: users
  });
});


// create user - http://localhost:3000/users
app.post('/users', (req, res) => {
  const { name, phone, email, address, age, photoUrl } = req.body;
  const newUser = {
    id: (users.length + 1).toString(),
    name,
    phone,
    email,
    address,
    age: parseInt(age),
    photoUrl
  };
  users.unshift(newUser);
  res.json({
    message: 'Usuario creado',
    timestamp: new Date().toISOString(),
    status: 'success',
    user: newUser
  });
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
