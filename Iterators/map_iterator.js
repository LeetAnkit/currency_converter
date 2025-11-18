//Very Common First Operations
const arr = [1 ,2 ,3 , 4, ,5,7,  8, ,9 ,10]

for (const ele of arr) {
    console.log( ele )
    
}


const mp = new Map();
mp.set( "Ankit", "Lucknow")
mp.set( "Ashmita", "Kolkata")
mp.set( "Rahul", "Delhi")
mp.set( "Kunal", "Panji")

console.log(mp.get("Ankit"))
console.log(mp.get("Ashmita"))


for (const [key, value] of mp) {
    console.log(key, ':-', value)
}