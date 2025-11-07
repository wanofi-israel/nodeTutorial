const {readFileSync,writeFileSync}=require('fs')

console.log('start');

const firstText=readFileSync('./content/first.txt','utf-8')
const secondText=readFileSync('./content/test.txt','utf-8')

console.log(firstText);
console.log(secondText);
writeFileSync('./content/first.txt','this is the updated vesion two  of the versions',{
    flag:'a'
})

console.log("done");
