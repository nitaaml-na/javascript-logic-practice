function findMinTest(arr) {
    let min = arr[0];

    for(let i = 1; i < arr.length;i++) {
        if(arr[i] < min) {
            min = arr[i];
        }
    }
    return min;
}
console.log(findMinTest([10,7,1,2]));