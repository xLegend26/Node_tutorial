const mongoose = require('mongoose');


//This is a constructor function and we're going to use it to construct a new schema. A schema is the thing a models uses to wrap around.
const Schema = mongoose.Schema;

//This create a new instance of a schema object. We need to pass an object as a param so this object can describe the structure of the documents we want to store in our blogs collection.
const blogSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    snippet: {
        type: String, 
        required: true,
    },
    body: {
        type: String, 
        required: true,
    }
},{timestamps:true});


//After the object we can pass a second argument to this Schema constructor. This is a bit like an options object.
//The next thing we have to do is create a model based off of this blogSchema. The name of models are usually given a capital letter. .model() takes in as a first argument, the name of the model.
//The name is important because it's going to look at the name, its going to pluralize it then look for that collection inside the db whenever we use this model in the future to communicate with the db
//So therefore its going to look for the blogs collection.

const Blog = mongoose.model('Blog', blogSchema);

//Remember the schema is the thing that describes the strcuture of our documents. The model surrounds that and then provides us with an interface by which to communicate with a db collection for that document type.

//The second argument is the schema we want to base the model on. 

//Last thing to do is export this model so we can use it elsewhere in the project

module.exports = Blog;