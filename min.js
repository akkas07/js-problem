const prices = [20000,15000,45000,100000,45000];

function getMin(numbers){
     let min = numbers[0];
   for(const num of numbers){
   if(num < min){
    min = num;
   }
    console.log(num);
   }
   return min;
}

const cheap = getMin(prices);
console.log('cheapest one is', cheap);