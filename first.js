console.log("mrinal cofing is the best");


const fs= require('fs');
fs.writeFile("output.txt",'writing File',(err)=>{
    if(err) console.log("Error in writing the file ");
    else console.log("file wriiten succesully");
}); 