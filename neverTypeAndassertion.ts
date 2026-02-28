let firstName:unknown = "Ankit"

let newName:string = firstName as string

type user ={
    name:"Ankit"
}

let obj:unknown = "{name:Ankit}";

let newObj = obj as user;
console.log(newObj);

type phone = "keypad" | "smartphone";
function getInfo(cellphone:phone){
    if(cellphone === "keypad"){
        console.log("it is a old phone");
        return;
    }

    if(cellphone === "smartphone"){
        console.log("it is genz phone");
        return;
    }
   cellphone; 
}


getInfo("smartphone")
