//first thing we have to do is require a core node module: the HTTP module

const _ = require('lodash')

const fs = require('fs');
const http = require('http');

//Now that we have this we can create the server

//createServer() is a method that creates a server for us. As an argument it takes in a callback function. THi CF is going to run everytime a request comes in to our server. For example if we request the webpage.
//if we wanted to we can store this in a constant. Inside the CF we get access to two different objects: req and res, request and response. 

//The req object is loaded with information about the request such as the URL that is being requested, the type of (GET or POST). We also get a response object which we use to actually send a response to the user in the browser.
//The res object which is what we use to send a response to the browser. Atm we are not doing anything with it so the browser will get stuck waiting. 

//The first step in creating a response is to formulate the response headers. For example what type of data we are sending back (Text, html, json,etc.). We can also set cookies with response headers.

const server = http.createServer((req,res) => {
    console.log('request made!');

    //lodash
        //The random method within lodash. will give us a random number between the two numbers entered into the argument. 
    const num = _.random(0,20);
    console.log(num);
        //Let say for example we want this fucntion to be ran once. We can use lodash to do that. 
    const greet = _.once(() => {
        console.log('ello m8.')
    });
    
    greet();

    //set header content type.
    res.setHeader('Content-Type', 'text/html')
    
    //Figure out the path a user visits
    let path = './views/';
    switch(req.url){
        case '/':
            // Take the path and add to it '+=' appends
            path += 'index.html';
            res.statusCode = 200;
            break;
        case '/about':
            path += 'about.html';
            res.statusCode = 200;
            break;
            case '/about-blah':
            //When a resource has been permanently moved and needs a redirect it gets the 301 status code.         
                res.statusCode = 301;
                res.setHeader('Location', '/about');
                res.end();
                break;
        // a default case will be used to route users if they don't choose any of these options
        default:
            path += '404.html';
            res.statusCode = 404;
            break;
    }

    //send an html file
    fs.readFile(path, (err,data) => {
        if(err){
            console.log(err);
            res.end();
        } else{
            //res.write(data);

            res.end(data);

            {/* if we had just one thing in to res.write we dont actually need 'res.write' it can just be added into end(), "res.end(data)"  */}

        }
    })
  
});

//By itslef the server wont really do anything yet. To make it actively listen to request, to do that we have to envoke the listen() method.
// the arguments that listen() takes is (portnumber,'hostname', () ={}). The function will fire when we start listening. 

server.listen(3000,'localhost',() => {
    console.log('listening for request on port 3000.');
});


//When you run server on node. It will return 'listening to request on port 3000'. Meaning that the server is actively running and listening for requests on port 3000.

//If we were to type 'localhost:3000' in a browsers address bar. It would be stuck loading becauase it is wating for a response from the server. However we do see the request being made in console.

//Everytime we make a change to a server-side file. If it is still running you won't see any changes until you restart the server file. So it has not picked up the code change.

//The information about the url is going to be very helpful later, when we come to send some responses. because we want to send a different response depenent on the route. (/about= about page, / = index or homepage)

