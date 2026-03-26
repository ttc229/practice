// Generate 500 random numbers between 1 and 5. Display count of each number generated

let inArray = [1,2,3,4,5];
let map = {};

for (let i =0; i< 500; i++) {
  let gen = Math.floor(Math.random() * 5) + 1;
  if (gen in map) {
    map[gen] +=1;
  } else {
    map[gen] = 1;
  }
}

for (let i=1; i<=5; i++) {
  console.log("count for element: " + i + "  " + map[i]);
}
