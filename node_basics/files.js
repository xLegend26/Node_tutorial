//'fs' is horthand for  file systems


const fs = require('fs');

//reading files

{/*
//readFile(), takes in two args, the first is a strings, which is a relative path to the file we want to read. The second argument is a function which will fire when this is complete.
//readFile is asynchronous, meaning it will take some time to do. Once it's done it will fire a call back function. 

//inside the callback function we take an err and the data, the stuff we read from the file. 

fs.readFile('./docs/blogs1.txt', (err,data) => {
    
    if (err) {
        console.log(err);
    }else {
        console.log(data.toString());
    }
    
// A buffer is a package of data being sent to us when we read this file. 

//A method or function that is async means it takes some time to do. It doesn't block out code. Meaning its not gonna stop the code from carrying on and executing other lines of code. Even tho its taking some time to do.
// it carries on with the code. and when its done it fires off the callback function. 
})
*/}


//console.log('Last line of code');

//write files
{/* //writeFile takes in three arguments. ('dir', '(text you want to input)', () => {}). The path, inputted text, and callback function
fs.writeFile('./docs/blogs1.txt','ello world', () =>{
    console.log('file was written!')
})

//If we write to a file that doesn't exist node will just create a new file. With the text.
fs.writeFile('./docs/blogs2.txt','hello,again', () =>{
    console.log('file was written!')
})
*/}

//directories

{/*

//Say for example we wanted to create a new directory called 'assets'. We can do that by uising a method called fs.mkdir('./(dirname)', () = >{})

//(!fs.existsSync) '!' reverses the logic of this conditional.

if(!fs.existsSync('./assets')){
    fs.mkdir('./assets', (err) =>{
        if(err){
            console.log(err);
        }
        console.log('folder created!')
    })
} else {
    fs.rm('./assets/blog2.txt', (err) => {
        if(err){
            console.log(err)
        }
        console.log('folder deleted.')
    })
}
*/}


//If we try to run this again when we already have an assets folder

//delete file

if (fs.existsSync('./docs/deleteme.txt', (err) => {
    if(err){
        console.log(err)
    }
    console.log('file deleted.')
})) {

}