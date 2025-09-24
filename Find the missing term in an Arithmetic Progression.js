function findMissing(list) {  
  let step = Math.min(...list.slice(1).map((val, i) => val - list[i]));
  
  for (let i = 0; i < list.length - 1; i++) {
    if (list[i + 1] - list[i] > step) {
      return list[i] + step;
    }
  }
  return list[0];
}