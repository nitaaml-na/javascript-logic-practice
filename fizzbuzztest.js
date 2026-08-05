function fizzbuzztest(arr) {
    let result = [];

    for(let i = 0; i < arr.length; i++) {
        if(arr[i] % 15 === 0) {
            result.push("FizzBuzz");
        }
        else if(arr[i] % 3 === 0) {
            result.push("Fizz");
        }
        else if(arr[i] % 5 === 0) {
            result.push("Buzz");
        }
        else {
            result.push(arr[i]);
        }
    }
    return result;
}
console.log(fizzbuzztest([1,3,4,5,6,15]));