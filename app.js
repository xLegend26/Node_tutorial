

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

//This is middleware that comes along with express. This basically takes all the urlencoded data that comes from the post request and parses it into an object that we can use on the req object. 
app.use(express.urlencoded({extended:true}));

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

 //Scope this post request to '/blog`
app.post('/blogs', (req,res) => {
   //we want to save a new blog document to the database, but we need acces to all the data that comes along in the post request. So to get the information we need to use a bit of middleware, which is going to parse the data we send into a workable format we can use and it's going to attach it to this request object.
   {/* console.log(req.body); */}
   //We now have access to the body method, this is only possible because of the urlencoded middleware. Now we want to create a new instance of a blog in this post request.
   //inside the instance we pass in an object with a different properties. But this object looks like the request body so instead we'll just insert that instead. 
   const blog = new Blog(req.body);
   blog.save()
      .then((result) => {
         console.log(result);
         console.log('post saved to DB!')
         res.redirect('/blogs');
      }) .catch((error) => {
         console.log(error);
      })
})

//Extract route parameter in a get request handler. To denote a route parameter we do ":(field)"
app.get('/blogs/:id', (req,res) => {
   const id = req.params.id;
   //console.log(id); . We need to retrieve the document with this id from the DB. 'Blog' model is usually have a capitalization. findbyID is async meaning we can tag on a .then() and a catch(). We want to pass the data that we get back, for this we will use an object called 'blog' in the properties but you can name it whatever. We pass the result into the blog object.
   Blog.findById(id)
      .then((result) => {
         res.render('details', {blog: result, title: 'Blog Details'});
      }).catch((error) => {
         console.log(error);
      })
})


app.delete('/blogs/:id', (req,res) => {
   //Remember the request paramater is how we will access the route parameter.
   const id = req.params.id;
   Blog.findByIdAndDelete(id)
      .then((result) => {
         //send back JSON to the front-end. Why would we do this if we can just redirect? Well when we send an AJAX request, which is what details.ejs is using <script>. This is because we are using regular JS and not a webform. When we send this type of request in node we cannot use a redirect as a response. We have to send back JSON or maybe text data bacck to the browser. 
         //We are going to send JSON data back to the browser, this JSON  data will have a redirect property. When we recieve that data back we're going to look at that redirect property, and that redirect property is going to be a URL to where we want to redirect to. That is all going to be handled in the front-end. 
         //the way we send JSON back is typically using .json(). THis is the typical response we'd use for an API, where we can reach out with JS to get data or delete data. 
         console.log('document deleted!');
         res.json({redirect: "/blogs"});
      }).catch((error) => {
         console.log(error);
      })
})

app.get('/blog/create', (req,res) => {
    res.render('create',{title: 'Create'})
})
 
 {/* 404 pages */}
 app.use((req,res) => { 
    res.status(404).render('404',{title: '404'})
 })