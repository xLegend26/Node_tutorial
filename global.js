//global object

//console.log(global);

/*
global.setTimeout(() => {
   console.log('in the timeout') 


   //If we wanted to stop this process we would want to access the clearInterval method. Inside setTimout you would put the clearInterval method
   clearInterval(int)
}, 3000);
*/

/*setTimeout(() => {
    console.log('in the timeout') 
}, 3000); */


//The difference betweeen setTimeout and setInterval is that setInterval will keep running after 1 second

/* const int = setInterval(() => {

    console.log('In the interval');

},1000) */



//full directory path
console.log(__dirname);
//full directory path with the filename added on. This is useful when your working with node, because you have to formulate paths.
console.log(__filename);


