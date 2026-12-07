// any: compiles, crashes at runtime if the shape is wrong
function getNameAny(input: any) {
  return input.user.name.toUpperCase();
}

// unknown: compiler forces you to check first
function getNameUnknown(input: unknown): string {
  if (
    typeof input === "object" &&
    input !== null &&
    "user" in input &&
    typeof input.user === "object" &&
    input.user !== null &&
    "name" in input.user &&
    typeof input.user.name === "string"
  ) {
    return input.user.name.toUpperCase();
  }
  throw new Error("Invalid input: user.name missing");
}

/*
    Narrowing tools
    typeof, instanceof, in, === null
    Type predicates: a function that returns value is T
*/

interface User {
  id: number;
  name: string;
}

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "name" in value &&
    typeof value.name === "string"
  );
}

const data: unknown = JSON.parse('{"id":1,"name":"Asha"}');
if (isUser(data)) {
  console.log(data.name); // typed as string here
}


