function testfibonacci2(arr) {
    let result = [0];

    let a = 0;
    let b = 1;

    for(let i = 1; i < arr; i++) {
        result.push(a)

        let temp = a + b;
        a = b;
        b = temp;
    }
    return result;
}
console.log(testfibonacci2([10]))