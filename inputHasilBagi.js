function inputHasilBagi(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 3 === 0) {
            result.push(arr[i]);
        }
    }
    return result;
}
console.log(inputHasilBagi([1,3,4,6,7,9,10,12]))