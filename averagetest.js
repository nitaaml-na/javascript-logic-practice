function averageTest(arr) {
    let total = 0;

    for (let i = 0; i < arr.length;i++) {
        total += arr[i];
    }
    return total / arr.length;
}
console.log(averageTest([1,2,3,4,5,6,7,8,9,10]))