function test (){
  console.log("test");
}

const stop = setInterval(test, 1000);

setTimeout(()=>{
  clearInterval(stop);
},5000);