const promise = new Promise((resolve,reject)=>{
    let fileLoader = false;
    if(fileLoader){
      resolve("file loaded");
    }else{
      reject("file not loaded");
    }
})

promise.then(val=>console.log(val))
.catch(err=>console.log(err));