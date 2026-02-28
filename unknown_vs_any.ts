let property:unknown = 34;

let newProperty:string = property as string;


let value:any = 56;
let newValue:string =  value // it give no error but error in unknown type
console.log(newValue)