
const memoization = (fn) =>{
  const cache = {};
  return function(...args){
    let n = args[0]; 
    if(n in cache){
      console.log("already in cache");
      return cache[n];
    }else{
      const result = fn(...args);
      console.log("calculating...");
      cache[n] = result;
      return result;
    }
  }
}


const cal = (n) =>{
  let result = 0;
  for(let i=0;i<n;i++){
    result += i;
  }
  return result;
}

let eff = memoization(cal);
console.time();
console.log(eff(5));
console.timeEnd();

console.time();
console.log(eff(5));
console.timeEnd();