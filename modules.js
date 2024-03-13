//a nice way to import multiple different things is called destructuring. That looks like this:
const {people,ages} = require('./people');
//If we wanted to import the poeple file into the modules file you would use the require statement
{/* const xyz  = require('./people'); */}

//We might need to split our code into multiple files. Then import and exort things into those files. IN this way we keep or code much more modular, reusable, and much easier to maintain.


const os = require('os');



//When we require something we're importing the file. When we require another file automatically node looks for that file it finds it and it runs that file. Which is why we see the array logged. 

//console.log(xyz);

console.log(os.platform(),os.homedir());


//' "xyz" returns an empty objects, also we can only access people from inside the people file. But if we wanted to access people in this file we have to manually export the variable we need.'


