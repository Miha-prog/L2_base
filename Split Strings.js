function solution(str){
   let newstr =[];
    if (str.length % 2 !== 0) {
    str += '_';
  }
  for(let i =0;i<str.length;i+=2){ newstr.push(str[i] + str[i + 1]);}
  return newstr;
}