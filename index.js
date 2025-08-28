const express = require('express')
const app = express()
require('dotenv').config(); // env onfigaration
require('./config/databaseConnect'); // Database connection
const port = process.env.PORT || 3000;
const cors = require('cors');

// use middlewares
const middlewares =[
    cors(),
    express.json(),
]
app.use(middlewares);


// import routes
const setRoute = require('./routes/routes');
setRoute(app);

// Error handling route
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
    next();
});

app.listen(port, () => console.log(`server is running !`))