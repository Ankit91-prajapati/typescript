enum companies { // if we not assign any value with enum it automatically assign some value which start from zero
  HONDA,
  HERO,
  TVS,
  BAJAJ,
  KTM,
  YAMAHA,
}
console.log(companies);
console.log(companies.HONDA); // enum like constant that have fixed value

enum bikes {
  HERO = "spendor",
  DUKE = "KTM390",
}

console.log(bikes);

enum truckNum {
  ASHOK = 3456,
  TATA,
}

console.log(truckNum);
