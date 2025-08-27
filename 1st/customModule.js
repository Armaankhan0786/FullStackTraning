function sub(a,b){
  if(a-b){
    return a-b;
  }else{
    return b-a;
  }
}

function sum(a,b){
  return a+b;
}
module.exports={
  sum, sub
}