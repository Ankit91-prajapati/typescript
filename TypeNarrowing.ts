function greet(id: string | number): string | number {
  if (typeof id === "string") {
    return `id in the form of string ${id.startsWith("A", 0)}`;
  }

  return `id is in the form of number${id.toFixed(2)}`;
}

console.log(greet(23));

type Admin = { role: "admin"; permissions: string[] };
type User = { role: "user"; email: string };

function checkRole(person: Admin | User) {
  if ("permissions" in person) {
    console.log(person.permissions);
  }
}
checkRole({ role: "admin", permissions: ["34", "45"] });

class Name {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
}

class Date {
  date: number = 23;
}

function getInfo(obj: Name | Date) {
  if (obj instanceof Name) {
    console.log(obj.name);
  }
}

getInfo(new Name("Ankit"));

type Error = {status:"error" , message:string};
type Success  = {status:"success" , data:string};
function handle(response:Error |Success){
    if(response.status === "error"){
        console.log(response.message)
    }

    if(response.status === "success"){
        console.log(response.data)
    }
}

handle({status:"success" , data:"completed"})




/* ye good practice nahi hai  sataus me user defined type hone chahiye not primitive type:

status is just string

 Could be "error", "success", "loading", "ok", "anything"*/

// type Error = { status: string; message: string }
// type Success = { status: string; data: string }

// function handle(response: Error | Success) {
//   if (response.status === "error") {
//     console.log(response.message)
//   }
// }

//  handle({status:"error" , message:"error"})
