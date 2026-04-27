// let price:number;
// price=799;
// console.log(price);


// let product:string;
// product="Headphone";
// console.log(product);


// let isStudent:boolean;
// isStudent=true;
// console.log(isStudent);


// let address:undefined;
// address=undefined;
// console.log(address);


// let salary=null;
// salary=null;
// console.log(salary);

// let tras:bigint;
// tras=47n;
// console.log(tras);


// let user1:Symbol;
// user1=Symbol("Ram");
// console.log(user1);


// let num1:bigint;
// num1=30n;
// let num2:bigint;
// num2=40n;
// console.log(num1+num2);



// let rollNos:number[]=[101,102];
// console.log(rollNos);
// let branches:string[]=["cse","ece"];
// console.log(branches);




// let mixed:(number|string|boolean)[]=["Aryan",35,true];
// console.log(mixed);


// let details:{name:string,age:number,address:{city:string}}={
//     name:"Ram",
//     age:20,
//     address:{
//         city:"Hyd"
//     }
// }

// console.log(details);



// //function

// //defining function paramenter as a specific datatype
// function latecomers(student1:string,rollNo:number){
//     console.log(student1);
//     console.log(rollNo);

// }
// latecomers("Rahil",22)



// //defining a whole function as a specific datatype it should return 
// function smileCompetition():string{
//     return "Yushuf"

// }
// let firstprize=smileCompetition()
// console.log(firstprize);




// // using any we can use any type of datatype
// let canteen:any;
// canteen="tea"
// canteen=15
// canteen=true
// canteen=null

//tuple--fixed order----it follows the same order otherwise it will show error
// let detail:[name:string,age:number,isEmployee:boolean]=["Aryan",20,true];
// console.log(detail);


// let var=20;
//  console.log(var);





// var don't know that let is a keyword that why it will give value but it know const is a keywrod so it will not give value in javascript..
//in typescript it is not appplicable

//  var let=20;
//  console.log(let);

// var const=20;
// console.log(const);


//literals--we can use our custom values.. using union here we are defining our custom values
// let palakStatus:"angry"|"smile"
// palakStatus="angry"
// console.log(palakStatus);


//here function will not return anything we have to use void woith functions that means function shoiuld not return anything 
// function Aryan():void {
//     console.log("Now He is lIstening the class ");
//     // return "after this example again and again"

// }console.log(Aryan());


// unknown---it is the safer version of any 
// that means i don't the type yet 

// problem with any is like if we are using number or boolean and we want to use uppercase or lowercase it will not work for number or booleand ]
// it will give error so that's why we use unknown to overcome the problem with any......
// let message:any
// message="Aryan is getting angry on me"
// message=true
// console.log(message.toUpperCase())
// sooooo...

// let message:unknown
// message="Hello";
// message=45;
// if(typeof message==="string"){
//     console.log(message.toUpperCase());

// }
// else{
//     console.log(message);
// }


// optional parameters--it provide us optional power that we can skip if want to skip the argument we can put or we can skip using 
// optional parameter
// function lunchBreak(time:number,day?:string){
//     console.log("Lunch Time: ",time);
//     console.log("Today is: ",day);

// }
// lunchBreak(1)
// lunchBreak(1,"wednesday")


//default parameters

// function fun(mood:string="smile"){
//     console.log(mood);

// }
// fun("angry")



// arrow function
// let a=(college:string,buildingNo:number,isCollegeGood:boolean):string=>{
//     console.log("Name of the college: ",college);
//     console.log("Building number: ",buildingNo);
//     // return "duck out"
//     console.log("college good/bad: ",isCollegeGood);
//     return "duck out"
// }
// a("LPU",38,false)



// for string datatype only 
// function chitChat(...rest:string[]){
//     console.log(rest);

// }
// chitChat("Hi","Hello","Bye","how","why")




// for number datatype only 
// function chitChat(...rest:number[]){
//     console.log(rest);

// }
// chitChat(1,2,3,4,5)



//mixed datatype
// 3ereeern
// interface user{
//     name:string,
//     spects:string,
//     rollNo:number,
// }

// let student1:user={
//     name:"Aryan",
//     spects:"32mp",
//     rollNo:22
// }
// console.log(student1);

// let student2:user={
//     name:"Raj",
//     spects:"48mp",
//     rollNo:26
// }
// console.log(student2);
// console.log(student2.name);
// student2.spects="52mp"
// console.log(student2);



let count:number|string;
count=78;
count="ram";


function fs(rating:number|string){

// console.log(rating.toUpperCase());

if(typeof rating==="string"){
    console.log(rating.toUpperCase());
}
else{
    console.log(rating);
}

}

fs(7)
fs("good")


