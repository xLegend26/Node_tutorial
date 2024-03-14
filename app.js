

const express = require('express');

const app = express();

//Register view engine

//.set() lets us configue some application settings. view engine happens to be one of those settings. By default this function looks into the views folder. you would need to set it with app.set('views','myviews')

app.set('view engine', 'ejs');



// Listen for requests

app.listen(3000);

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

    res.render('create',{title: 'Create'})
})
 
 {/* 404 pages */}

 app.use((req,res) => {
    res.status(404).render('404',{title: '404'})
    //res.status(404).sendFile('./views/404.html', {root: __dirname})
 })