
console.log("-----------Datatype Assignment ------------------");
console.log("-----------Identify the datatypes-1 ------------------");

//25
let num1 = 25;
console.log(num1);
console.log(typeof num1);

//"JavaScript"
let fname = "JavaScript"
console.log(fname);
console.log (typeof fname);

//Boolean True or False
let isColor ="True"
console.log("My favorite color is Red?: "+isColor);
console.log(typeof isColor);

//Undefined
let Number;
console.log("My mobile number is?: ",Number);
console.log(typeof Number);

//NULL
let lastName=null
console.log("My last name is?: ",+lastName);
console.log(typeof lastName);

//123.45
let num=123.45;
console.log(num);
console.log(typeof num);

//12345678901234567890n
let num2=12345678901234567890n
console.log(num2);
console.log(typeof num2);

//Symbol("id")
let sym = Symbol("id");
console.log("Value is:" ,sym);
console.log(typeof sym);

console.log("-----------Create Variables of Different Datatypes-2 ------------------");

//String
let ename = "Anu";//String
console.log(ename);
console.log(typeof ename);

//Number
let enumber = 101;//Number
console.log(enumber);
console.log(typeof enumber);

//Boolean
let isPresent= true;//Boolean
console.log(" Is Anu present in the class today:" +isPresent);
console.log(typeof isPresent);

//Undefined
let email;//Undefined
console.log(email);
console.log(typeof email);

//NULL
let abc=null;//Null
console.log(abc);
console.log(typeof abc);

//BigInt
let emobile= 1234n;//BigInt
console.log(emobile);
console.log(typeof emobile);

//Symbol
let sSymbol = Symbol("time");//Symbol
console.log(sSymbol);
console.log(typeof sSymbol);

//Object
let person={
    id:101,
    name:"Anu"
};//Object
console.log(person);


console.log("-----------Predict the output-3------------------");
//Without running the code, predict the output:
console.log(typeof 100); //Number
console.log(typeof "100");//String
console.log(typeof true);//Boolean
console.log(typeof undefined);//Undefined
console.log(typeof null);//Object
console.log(typeof 100n);//BigInt

console.log("-----------Student Information-Create variables to store -4------------------");
let sName = "Anu";//string
console.log(sName);

let sAge = 38;//number
console.log(sAge);

let spercentage = 95;//number
console.log(spercentage);

let trigger = true;//boolean
console.log(trigger);

let Grade = "A";//string
console.log(Grade);

console.log("-----------5.Create two variables:------------------");
//let userName;
//let userEmail = null;
//Print both values and their datatypes.

let userName;
let userEmail = null;

console.log(userName);
console.log(typeof userName);
console.log(userEmail);
console.log(typeof userEmail);



/*

1.	What is the difference between undefined and null?
A.	undefined means a variable has been declared but has not been assigned a value. 
null is an intentional assignment that represents "no value" or "empty value."
	
2.	What does typeof userName return?
A.	undefined

3.	What does typeof userEmail return?
A.	object

4.	Why is typeof null considered unusual in JavaScript?
A.	Because it is historical bug in JavaScript. Due to early implementation mistake in JavaScript, the result remains “object” for backward compatibility. This has been preserved so that older code will not break.
*/
