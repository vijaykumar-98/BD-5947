//Partial changes all the properties in an object to be optional.

interface Point {
    x: number,
    y: number
}

let pointPart: Partial<Point> = {};
console.log(pointPart)


//Required changes all the properties in an object to be required.

interface User{
    name: string,
    age: number,
    address?: string
}

let requiredUser : Required<User> = {
    name: "test1",
    age: 24,
    address: "Ahmedabad"
}

console.log(requiredUser);


//Record is a shortcut to defining an object type with a specific key type and value type.

const nameAgeMap: Record<string, number> = {
  'Alice': 21,
  'Bob': 25
};

console.log(nameAgeMap)


interface Person {
  name: string;
  age: number;
  location?: string;
}

const bob: Omit<Person, 'age' | 'location'> = {
  name: 'Bob'
  // `Omit` has removed age and location from the type and they can't be defined here
};

// Pick removes all but the specified keys from an object type.

interface Person {
  name: string;
  age: number;
  location?: string;
}

const bob1: Pick<Person, 'name'> = {
  name: 'Bob'
  // `Pick` has only kept name, so age and location were removed from the type and they can't be defined here
};

//Exclude removes types from a union.

type Primitive = string | number | boolean
const value: Exclude<Primitive, string> = true; // a string cannot be used here since Exclude removed it from the type.


