function longest(arr, n) {
  let used = new Array(arr.length).fill(false); 
  let result = null;

  for (let k = 0; k < n; k++) {  
    let ind = -1;
    for (let i = 0; i < arr.length; i++) {
      if (used[i]) continue; 
      if (ind === -1) {
        ind = i;
      } else if (arr[i].length > arr[ind].length) {
        ind = i;
      } else if (arr[i].length === arr[ind].length && i < ind) {
        ind = i;
      }
    }
    result = arr[ind];
    used[ind] = true; 
  }

  return result; 
}