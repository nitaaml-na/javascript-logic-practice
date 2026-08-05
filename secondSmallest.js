function secondSmallest(arr) {
    let min = Infinity;
    let second = Infinity;

    for (let num of arr) {
        if (num < min) {
            second = min;
            min = num;

        }
        else if (num < second && num > min) {
            second = num;
        }
    }
    return second;
}
console.log(secondSmallest([4,2,6,3,1]))