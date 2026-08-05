function fizzBuzz(arr){

    let result = [];

    for(let num of arr){

        if(num % 15 === 0){

            result.push("FizzBuzz");

        }
        else if(num % 3 === 0){

            result.push("Fizz");

        }
        else if(num % 5 === 0){

            result.push("Buzz");

        }
        else{

            result.push(num);

        }

    }

    return result;
}
console.log(fizzBuzz([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15]));