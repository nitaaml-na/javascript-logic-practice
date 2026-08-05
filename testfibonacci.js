function testFibonacci(n) {
    let result = [];

    let a = 0;
    let b = 1;

    for (let i = 0; i < n; i++) {
        result.push(a);   
        
        let temp = a + b;
        a = b;
        b = temp;
    }

    return result;
}
console.log(testFibonacci(10));