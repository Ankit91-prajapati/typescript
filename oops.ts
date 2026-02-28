class MotorCycle {
  name: string;
  company: string;
  model: number;
  private _numberPlate: number;



  constructor(name:string , company:string ,model:number ,numberPlate:number ){
    this.name = name;
    this.company = company;
    this.model =model;
    this._numberPlate = numberPlate

  }
}

let bike1 =new MotorCycle("splendor" , "Hero" , 2026 , 4556677);


interface cycle<T>{
    name:T;
    brand:T;

}

class Atlas<T> implements cycle<T>{
    name:T;
    brand:T;
    constructor(name:T , brand:T){
        this.name = name;
        this.brand =brand;
    }
}

let cycle1 =new Atlas<string>("ranger" , "tata")

console.log(cycle1.name)


try {
  let a = 10;
  let b = 0;

  if (b === 0) {
    throw new Error("divide by zero");
  }

  console.log(a / b);
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}
