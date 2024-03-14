

const express = require('express');

const morgan = require('morgan');

const app = express();

//Register view engine

//.set() lets us configue some application settings. view engine happens to be one of those settings. By default this function looks into the views folder. you would need to set it with app.set('views','myviews')

app.set('view engine', 'ejs');



// Listen for requests

app.listen(3000);

//middleware & static files (css,images). All we have to do is pass a folder name into .static()..static('public'), this means that if we created a folder called public, anything inside that folder is going to be made available
// as a static file to the front-end.

app.use(express.static('public'));


{/* Custome middleware
      The browser is going to hang when we run this middleware. Because express doesn't know how to move on. So we have to explicitly tell it to move to the next function using the .next() function. We get 
      access to this function by first adding it as a parameter.
*/}
app.use((req,res,next) => {
   console.log('A new request has been made: ');
   console.log('hostname: ' , req.hostname);
   console.log('path: ' , req.path);
   console.log('method:' , req.method);
   next();
   //This next() tells express, "Look we're finished inside this middleware. Now move on to the next block"
})

//pass through an option into the argument. We are passing in the 'dev' option. This dictates how it's going to be formatted. 
app.use(morgan('dev'))

//To respond to these requests:

app.get('/', (req, res) => {
    const blogs = [
        {title: 'Yoshi finds eggs', snippet: 'Lorem ipsum dolor sit amet consectetur'},
        {title: 'Mario finds stars', snippet: 'Lorem ipsum dolor sit amet consectetur'},
        {title: 'How to defeat bowser', snippet: 'Lorem ipsum dolor sit amet consectetur'},
      ];
    
    //we use the .render() to take a view render it and send it back to the browser. All we have to do is send the file name minus the extension
    res.render('index', {title: 'Home', blogs:blogs});

   //res.sendFile('./views/index.html', {root: __dirname});
   
})
 app.get('/about',(req,res) => {

    res.render('about',{title: 'About'});
    //res.send('<p>About page<p>');   
    //res.sendFile('./views/about.html', {root: __dirname});
 })

app.get('/blog/create', (req,res) => {
   //this is middleware
    res.render('create',{title: 'Create'})
})
 
 {/* 404 pages */}

 app.use((req,res) => {
   //This is middleware
    res.status(404).render('404',{title: '404'})
    //res.status(404).sendFile('./views/404.html', {root: __dirname})
 })