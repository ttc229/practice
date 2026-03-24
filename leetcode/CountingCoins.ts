let resultArray: number[][] = [];
let changeArray = [1,5,10,20,50,100];
 
function makeChangeRecursive(totalValue: number, valueSoFar: number, combination: number[],currentIndex: number) {
  // Base case 1: reached target amount
  if (valueSoFar === totalValue) {
    console.log('valueSoFar === totalValue. Combination Length: ' + combination.length);
    combination.forEach((coin) => {
      console.log(coin);
    });
    console.log("   \n   ");
    resultArray.push([...combination]);
    return;
  }
  // Base case 2: Amount greater than totalVale or no more coins to consider
  if (valueSoFar > totalValue || currentIndex === changeArray.length) {
    return;
  }
  // Option 1 : include current coin
  combination.push(changeArray[currentIndex]);
  makeChangeRecursive(totalValue, valueSoFar + changeArray[currentIndex], combination, currentIndex);
  combination.pop(); // Backtrack (remove coin to explore other options)
  // Option 2: Exclude current coin and move to next denomindation
  makeChangeRecursive(totalValue, valueSoFar, combination, currentIndex+1);
}
 
export function main() {
  makeChangeRecursive(50,0,[],0);
  console.log('Total combinations:', resultArray.length);
  console.log('Combinations:', resultArray);
}
 
main();