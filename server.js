//first thing we have to do is require a core node module: the HTTP module

const http = require('http');

//Now that we have this we can create the server

//createServer() is a method that creates a server for us. As an argument it takes in a callback function. THi CF is going to run everytime a request comes in to our server. For example if we request the webpage.
//if we wanted to we can store this in a constant. Inside the CF we get access to two different objects: req and res, request and response. 

//The req object is loaded with information about the request such as the URL that is being requested, the type of (GET or POST). We also get a response object which we use to actually send a response to the user in the browser.

const server = http.createServer((req,res) => {
    console.log('request made!')
});

//By itslef the server wont really do anything yet. To make it actively listen to request, to do that we have to envoke the listen() method.
// the arguments that listen() takes is (portnumber,'hostname', () ={}). The function will fire when we start listening. 

server.listen(3000,'localhost',() => {
    console.log('listening for request on port 3000.');
});


//When you run server on node. It will return 'listening to request on port 3000'. Meaning that the server is actively running and listening for requests on port 3000.

//If we were to type 'localhost:3000' in a browsers address bar. It would be stuck loading becauase it is wating for a response from the server. However we do see the request being made in console.