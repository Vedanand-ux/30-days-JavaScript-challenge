const cache = {};
const memoization = function(a,b){

    const key = a+":"+b;
    if(!(key in cache)){
        let result = cal(a,b);
        console.log("calulating...",result);
        cache[key] = result;
        return result;
    }else{
        console.log("result from cache....",cache[key]);
        return cache[key];
    }
}


const cal = function(a,b){
    console.log('calculating from cal function... ');
    return (a+b)*(a-b)*(a*b);
}

memoization(2,3);

memoization(2,3);

memoization(2,3);
