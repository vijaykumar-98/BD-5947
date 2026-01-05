// aliases

type CarYear = number

type Cartype = string 

type CarModel = string 

type Car = {
    year: CarYear,
    type: Cartype,
    model: CarModel
}

const year : CarYear = 2020
const type : Cartype = "Toyota"
const model: CarModel = "Corolla"

const car : Car = {
    year: year,
    type: type,
    model: model
}

console.log(car);

// interfaces

interface Rectangle{
    length : number,
    width: number
}

const rectangle: Rectangle= {
    length: 20,
    width: 10
}

console.log(rectangle)

// extending interfaces

interface ColoredRectangle extends Rectangle {
    color: string
}

const coloredRectangle : ColoredRectangle = {
    length: 30,
    width: 15,
    color: 'red'
}

console.log(coloredRectangle);