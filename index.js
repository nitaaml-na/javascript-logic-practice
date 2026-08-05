function reverseString(sampleInput) {
let output ='';

for (let i=sampleInput.length-1;i>=0;i--) {
output += sampleInput[i];
}
return output;
}
console.log(reverseString("katok"));