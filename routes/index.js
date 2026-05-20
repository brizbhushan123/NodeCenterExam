const express = require('express');
const os = require('os');
const bodyParser = require('body-parser');
const passport = require('../config/passport');
const api = require('./api');
const networkInterfaces = os.networkInterfaces();
const currentIp = networkInterfaces.wlp2s0[0].address;
const app = express();
const port = 1025
app.use(passport.initialize());
app.use(function (req, res, next) {
    // Website you wish to allow to connect
    res.setHeader('Access-Control-Allow-Origin', '*');
    // Request methods you wish to allow
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
    // Request headers you wish to allow
   res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');
    res.setHeader('Access-Control-Allow-Headers','Authorization, Content-Type');
    // Set to true if you need the website to include cookies in the requests sent
    // to the API (e.g. in case you use sessions)
    res.setHeader('Access-Control-Allow-Credentials', true);
    // Pass to next layer of middleware
    next();
});
app.use(bodyParser.json());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use('/api',api); 
app.listen(port,()=>{
    console.log(`server start port http://${currentIp}:${port}`);
})