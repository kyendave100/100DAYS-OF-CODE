function analyzeNumbers(arr) {
  let sum = 0;
  let largest = arr[0];
  let smallest = arr[0];
  let evenCount = 0;
  let oddCount = 0;

  for(let i = 0; i < arr.length; i++){
    sum += arr[i]

    if(arr[i] > largest){
    largest = arr[i]
  }
  if(arr[i] < smallest){
    smallest = arr[i]
  }
  if (arr[i] % 2 === 0){
    evenCount += 1
  } else{
    oddCount +=1
  }
  }
  let average = sum / arr.length;

  console.log(`Sum: ${sum}`);
  console.log(`Average: ${average}`);
  console.log(`Largest: ${largest}`);
  console.log(`Smallest: ${smallest}`);
  console.log(`Even count: ${evenCount}`);
  console.log(`Odd count: ${oddCount}`);
  
  return {
  sum: sum,
  average: average,
  largest: largest,
  smallest: smallest,
  evenCount: evenCount,
  oddCount: oddCount
};
}
console.log(analyzeNumbers([5, 12, 3, 47, 8, 20, 15]));