

const express = require('express');
const morgan = require('morgan');

//Now we can use this mongoose object here to connect to the database.
const mongoose = require('mongoose');

//importing a blog 
const Blog = require('./models/blog');
const { result } = require('lodash');

//express app
const app = express();

//connect to mongodb
const dbURI = 'mongodb+srv://coaritej:022338@cluster0.blicmza.mongodb.net/Node-tuts';

mongoose.connect(dbURI)
   .then((result) =>{
      console.log('connectect to DB!');
   // Listen for requests
      app.listen(3000);
   }).catch((error) => {
      console.log(error);
   })

//Register view engine
//.set() lets us configue some application settings. view engine happens to be one of those settings. By default this function looks into the views folder. you would need to set it with app.set('views','myviews')
app.set('view engine', 'ejs');


//middleware & static files (css,images). 
//All we have to do is pass a folder name into .static()..static('public'), this means that if we created a folder called public, anything inside that folder is going to be made available as a static file to the front-end.
app.use(express.static('public'));


//pass through an option into the argument. We are passing in the 'dev' option. This dictates how it's going to be formatted. 
app.use(morgan('dev'))


{/* 
// mongoose and mongo sandbox routes
   app.get('/add-blog',(req,res) => {
   // inside we want to create a new instance of a blog document then save that the the blogs collection in the db. We're using the model to create a new instance of a blog document within the code and in here we pass an object with the different properties of this blog.
      const blog = new Blog({
         title: 'newblog 2',
         snippet: 'about my new blog',
         body:'more about my new blog',
      });

      blog.save()
         .then((result) =>{
            res.send(result);
         }).catch((err) => {
            console.log(err);
         })
   });

   // retrieving all blogs
app.get('/all-blogs', (req,res) => {
   Blog.find()
      .then((result) => {
         res.send(result);
      }).catch((error) => {
         res.send(error);
      });
})

app.get('/single-blog',(req,res) => {
   Blog.findById('65f35e34a036f374de808c41')
   .then((result) => {
      res.send(result);
   }).catch((error) => {
      res.send(error);
   })
})
*/}



//routes
app.get('/', (req, res) => {

   res.redirect('/blogs');

})
 app.get('/about',(req,res) => {

    res.render('about',{title: 'About'});

 })

 // Blog routes
//This is the route you want to go to if you want a page back where we display all of the blogs.
 app.get('/blogs', (req,res) =>{
   //'sort({createAt: -1})', remember these are the time stamps that mongoose added on for us. The line of code means to sort it in descneding order. With the newest being at the top of the page and the oldest at the bottom. 
   Blog.find().sort({ createdAt: -1})
      .then((result) => {
         res.render('index',{ title: 'All Blogs', blogs:result})
      }).catch((error) => {
         console.log(error)
      })
 })

app.get('/blog/create', (req,res) => {
    res.render('create',{title: 'Create'})
})
 
 {/* 404 pages */}
 app.use((req,res) => { 
    res.status(404).render('404',{title: '404'})
 })