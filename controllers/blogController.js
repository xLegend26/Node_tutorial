//MDN naming convention: blog_index, blog_details, blog_create_get, blog_create_post, blog_delete

{/*

    blog index: get all the blogs and inject those into the index view.

    blog_details: get a single blog and inject into details view

    blog_create_get: send back the actual form 

    blog_create_post: add a new blog

    blog_delete: delete a blog

*/}
//importing a blog. We need this here because we are interacting with the blog model. '..' means to come out of the current folder. 
const Blog = require('../models/blog');

const blog_index = (req,res) => {
    Blog.find().sort({ createdAt: -1})
       .then((result) => {
          res.render('blogs/index',{ title: 'All Blogs', blogs:result})
       }).catch((error) => {
          console.log(error)
       })
}

const blog_details = (req,res) =>{
    const id = req.params.id;
    //console.log(id); . We need to retrieve the document with this id from the DB. 'Blog' model is usually have a capitalization. findbyID is async meaning we can tag on a .then() and a catch(). We want to pass the data that we get back, for this we will use an object called 'blog' in the properties but you can name it whatever. We pass the result into the blog object.
    Blog.findById(id)
       .then((result) => {
          res.render('blogs/details', {blog: result, title: 'Blog Details'});
       }).catch((error) => {
          console.log(error);
       })
}

const blog_create_get = (req,res) => {
    res.render('blogs/create',{title: 'Create'})
}

const blog_create_post = (req,res) => {
    const blog = new Blog(req.body);
    blog.save()
       .then((result) => {
          console.log(result);
          console.log('post saved to DB!')
          res.redirect('/blogs');
       }) .catch((error) => {
          console.log(error);
       })
}
const blog_delete = (req,res) => {
    //Remember the request paramater is how we will access the route parameter.
    const id = req.params.id;
    Blog.findByIdAndDelete(id)
       .then((result) => {
          console.log('document deleted!');
          res.json({redirect: "/blogs"});
       }).catch((error) => {
          console.log(error);
       })
}
module.exports = {
    blog_index,
    blog_details,
    blog_create_get,
    blog_create_post,
    blog_delete
}