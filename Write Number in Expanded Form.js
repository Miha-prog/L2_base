function expandedForm(num) {
   let str = num.toString();
  let parts = []; 

  for (let i = 0; i < str.length; i++) {
    if (+str[i] !== 0) {
      let value = +str[i] * Math.pow(10, str.length - i - 1);
      parts.push(value);  
    }
  }

  return parts.join(" + ");  
}