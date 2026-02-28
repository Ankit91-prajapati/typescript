let value:number | string = 45; //union

let api:"pending"| "fulfill" | "suspended"  = "pending";

let correctValue = [23,45,67];
let newValue: number |undefined;

for(value of correctValue){
    if(value === 45){
        newValue = value;
        break;
    }

}

console.log(newValue);

