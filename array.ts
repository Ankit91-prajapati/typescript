let cars: string[] = ["marutisuzuki , punch , scarpio , kia , fortuner"];

cars.push("duster");

// cars.push(34)
console.log(cars);

let carsAndNumber: (string | number)[] = ["innova", 3456];
console.log(carsAndNumber);

let arrayobj: {}[] = [
  { id: 1, name: "Ankit", class: "BCA" },
  { id: 2, name: "Mohan", class: "Bsc" },
];

console.log(arrayobj);

type car = {
  name: string;
  company: string;
  carNumber: number;
};

let Cars: car[] = [{ name: "Brezza", company: "Maruti", carNumber: 3456 }];
