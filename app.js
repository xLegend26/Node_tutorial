//This line of code returns to us a function which we are storing in express
const express = require('express');

//Express app.  This line of code envokes the express function. to create an instance of an express app, which we are storing in the constant 'app'.
const app = express();





// Listen for requests
//listen() also returns an instance of the server much like when we create the server in server.js
app.listen(3000);

//To respond to these requests:
//if we wanted to listen for a GET request we would use the .get() method. This takes in two arguments 1. what path you want to listen to,  2. A function which takes in a req and res object as an argument. So we can do something 
//with those. req contains info like url, method,. While the res object, which we can use to send a response.
app.get('/', (req, res) => {

    {/* //We can use the response object like we did in server.js. But now that we have express we have a third method called: res.send(). The good thing about this method is it infers the type of content we are 
    //trying to send to the browser and it automatically sets the Content-Type header. So we dont need as many lines of code, we dont need to do anymore because express automatically works that out for us. Depending on the content we send back.
    //Another benifit is that express automatically infers the status code. But there will be cases where we would want to do that manually.*/}
   // res.send('<p>homepage</p>');

    {/*//By default there is an error with this code. This path is not meant to be a relative path. Or rather if it is we need to tell express where is it relateive from. Because by default its going to look for an
    //absolute path, the path from the root of our computer. To negate this we have to pass a second param or argument which is an object. An options opject, we can specify now what the root should be.
    //What is this relative too?
    // To get the root dir or the root of the project we can use "__dirname" that gets us the directory we are currently in inside this file. */}   
   res.sendFile('./views/index.html', {root: __dirname});
   
})
 //We've seen how to respond to a single GET request for '/'. But if we go to any other URL nothing will pop up. 
 //That is because we do not have a route handler set up for that URL. We can do that by adding multiple of the GET handlers.

 app.get('/about',(req,res) => {

    //res.send('<p>About page<p>');   
    res.sendFile('./views/about.html', {root: __dirname});
 })


 {/* Redirects */}

 app.get('/about-us', (req, res) => {
    //under the hood express sends this response to the browser and forces it into a new request for '/about'
    res.redirect('/about');
 })
 
 {/* 404 pages */}

//we use the method use() to create middleware and fire middleware functions in express. The use funciton basically says, "use this function for every incoming request". It's not scoped out to a particular URL
//The 404 and more importantly the .use() method should go at the bottom. Express doent know this is a 404 page so we have to manually do it. By tagging on the .status() method. 
 app.use((req,res) => {
    res.status(404).sendFile('./views/404.html', {root: __dirname})
 })