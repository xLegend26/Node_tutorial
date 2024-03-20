
const express = require('express');

const blogController = require('../controllers/blogController');



//.Router() creates a new instance of a router object. Now we can attach these request handlers to the router instead of the app. 
const router = express.Router();

//By replacing app with router, which is like a mini app, its like the app but by iteself it does nothing. We need to use the router within the app. So we are attaching the handlers to the router. 

//Blog home page
//When we scope our blogroute to '/blogs'. We are saying, "Only use these blog route when the url starts with /blogs". So if we are scoping it in app, we dont need to to add the '/blogs' to this file. 
 router.get('/', blogController.blog_index);
 router.post('/',blogController.blog_create_post);
 router.get('/create',blogController.blog_create_get)
 router.get('/:id', blogController.blog_details)
 router.delete('/:id',blogController.blog_delete)
 
 //So as you can see we extracted all of the different handlers into a blogController file. So we're keeping all of the controller logic seperate from the routes.
 //So our code is easier to read and is more modular.

 //Speakin of views we can strucutre or views a bit better too. SInce at some point we might have multipile different resources. (Users, polls, comments categories, and blogs).
 //Therefore your might need a create,details, index for each individual resource. What we can do is scope these by puttin them in their own folder. (blogs folder)

 module.exports = router;