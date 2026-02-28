let newObj:{name:string  ,class:string , roll:number}

newObj = {
    name:"ankit",
    class:"BCA" ,
    roll:2344
} 

console.log(newObj)

type bus ={
    type:string ,
    wheels:number,
}

type car = Partial<bus>

let cars:car = {
    type:"small"
}