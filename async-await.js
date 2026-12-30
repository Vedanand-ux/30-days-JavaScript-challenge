
function loadfile(){
  return new Promise((resolve,reject)=>{
      let fileloader = false;
      if(fileloader){
        resolve("file loaded");
      }else{
        reject("file not loaded");
      }
  })
}

 async function myFunction(){
  try{
    const value =  await loadfile();
  console.log(value);
  }catch(err){
    console.log(err);
  }
}

myFunction();