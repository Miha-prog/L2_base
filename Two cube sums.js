function hasTwoCubeSums(n) {
  let pi =[];
  
  
  for(let a =1; a*a*a <n; a++)
  {
    for (let b = a+1; b*b*b <n;b++)
    {
      if(a**3 + b**3 === n)
      {
        pi.push([a,b]);
      }
    }
  }
  return pi.length >= 2;
}