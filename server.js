const _ = require('lodash')

const fs = require('fs');
const http = require('http');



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



server.listen(3000,'localhost',() => {
    console.log('listening for request on port 3000.');
});



