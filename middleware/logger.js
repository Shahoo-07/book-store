const fs = require('node:fs');


exports.loggermiddleware = function(req,res,next){

    const log = `\n[${Date.now()}] ${req.method} ${req.path}`;    
    fs.appendFileSync('logs.txt',log,'utf-8');
    next(); // creating a middleware to log all requests to a file 

}

