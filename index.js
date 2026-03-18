const express = require('express');
const app = express();
const path = require('path');
const ConnectDb = require('./connection');
const cookieParser = require('cookie-parser');
const { restrictToLoggedInUserOnly } = require('./middleware/auth');
require('dotenv').config();

const urlRoute = require('./routes/url');
const staticRouter = require('./routes/staticRouter');
const userRouter = require('./routes/user');

ConnectDb();

app.use(express.json());
app.use(express.urlencoded({ extended: true}));
app.use(cookieParser());

app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));

app.use('/', staticRouter, userRouter, urlRoute);

app.listen(process.env.port, ()=> {
    console.log(`Server is running on port ${process.env.port}`);
})