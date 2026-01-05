// Union types are used when a value can be more than a single type.

function PrintStatusCode(code: string | number){
    console.log(`staus code is ${code}`)
}

console.log(PrintStatusCode(404))
console.log(PrintStatusCode("404"))