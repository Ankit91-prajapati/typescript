type vehicle = "sedan" | "suv"
let car:vehicle = "sedan"
console.log(car)


type company1 = {
    companyName:string;
    country:string;
    vehicleType:"bus"| "truck" |"car";
    
}
type company2 = {
    cars:"seden" | "suv"|"cupe";
}
type company = company1 & company2;

function getInfo(company:company){
    if(company.companyName === "tata"){
        console.log(company.companyName)
    }
}
getInfo({companyName:"tata" , country:"india" ,vehicleType:"truck" , cars:"cupe"})




interface bus{
    name:string;
    model:number;
    type:"small" |"big";
}

let tataBus:bus = {name:"trailer" , model:2019 , type:"big"}
console.log(tataBus)



interface cars {
    name:string;
}

class Suv implements cars{
    name:string = "sedan"
}

interface Mahindra extends cars{
    type:string;
    fuel:"diesel" |"petrol";
    getInfo():void
}

class Scarpio implements Mahindra{
    name:string;
    type:string;
    fuel:"diesel" |"petrol";
    constructor(name: string, type: string, fuel: "diesel" | "petrol") {
       this.name = name;
       this.fuel = fuel;
       this.type = type;

    }

    getInfo(): void {
        console.log(this.name , this.fuel ,this.type)
        
    }
}

let car1 = new Scarpio("boloro" , "suv" , "diesel" )
car1.getInfo( )


//Generics

function getValue<T>(user:T):T{
    return user
}

console.log(getValue<string>("Ankit Prajapati"));



class  Box<T>{
    private value:T;
    constructor(value:T){
        this.value  =value
    }

    getter(){
        return this.value
    }
}

let b1 =new Box<number>(45)
console.log(b1.getter())




interface game<T>{
    type:T,
    match:T
}

let cric1:game<string> = {
    type:"Ankit",
    match:"cricket"

}

console.log(cric1)
