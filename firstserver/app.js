const http =require('https');

const server = http.createServer((req, res) =>{
  console.log(req);

});

const port =8005;
server.listen(port,()=>   {
console.log(`Server is running at https://localhost:${port}`);
});