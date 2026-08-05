function deretMenurun(arr) {

    for (let i = 0; i < arr.length; i++) {

        for (let j = 0; j < arr.length-1; j++) {
            if(arr[j] < arr[j+1]){
            let temp = arr[j];
            arr[j] = arr[j+1];
            arr[j+1] = temp;
            }
        }
    }
   let result = [];

   for (let i = 0; i < arr.length ; i++) {
    if(arr[i] % 2 === 0) {
        result.push("x");
    }
    else{
        result.push(arr[i]);
    }
   }
   return result;
}
console.log(deretMenurun([1,2,3,4,5,6,7,8]));