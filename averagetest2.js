function averagetest2(arr) {
    let result = 0;

    for(let i = 0; i < arr.length; i++) {
        result += arr[i];
    }
    return result / arr.length;
}
console.log(averagetest2([1,2,3,4,5,6,7,8,9,10]))