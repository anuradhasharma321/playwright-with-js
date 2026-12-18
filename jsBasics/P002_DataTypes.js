/*
Variable
=========
-variable is name of storage location where we can store data
-In Javascript we use 3 keywords to declare variables

1. var(old java script/ not recommended to use)

in 2015 as per new egma script standard modern javascript keywords being used
2. let(mutable data, data that we can change)
3. const(immutable data, data that we cannot change)

Syntax:
=======
keyword variablename=value

Example:
========
let age=25;
const fname="priyanka";

Datatypes:
=========
-type of data define by datatypes
-javascript is a dynamically typed language and that is a reason we never use datatype 
to declare data for variables.

use keyword , variable name and assign value

Two Types:-
1) Primitive data type (value based)
2) Non Primitive data type (reference based/address)


--typeof operator
--to understand what type of data store into variable we use typeof operator
in java script


*/
console.log("-----------number type-------");
/*
Any numerical data like positive integer or negative integer or decimal digit number 
we store as number type
*/

let num1=100;
console.log(num1);
console.log(typeof num1)//number

let salary=89.99;
console.log("salary is: "+salary);
console.log(typeof salary)//number

let temperature=8;
console.log("temperature is:",temperature);
console.log(typeof temperature)//number

//Dynamic Behaviour
console.log(num1);//number
num1="Jay"
console.log(num1);//jay
console.log(typeof num1);//string

console.log("--------Boolean Type-------");
/*
Boolean means True or False
*/

let isactive=true;
console.log("All participants are active?  " +isactive);
console.log(typeof isactive);//Boolean

let isemployee=false;
console.log("All participants are employeed?  " +isemployee);
console.log(typeof isemployee);//Boolean

console.log("---------String Type---------");
/*
String:
collection of characters is called string
in JS we use string in 2 ways
1) String is primitive data type
2) String is used as object 

Ways to declare any string 
==========================
1) Single quoat 'Hello'
2) Double quoat "Hello"
3) Template String (Added ES6) backtick `Hello`

Note:
In javascript we don't have char type to store single character
Everything will be just string


*/

let fname="anu";
console.log("First name is: "+fname);
console.log(typeof fname);//string

let email='anu123@gmail.com'
console.log("email id  is: "+email);
console.log(typeof email);//string

let location=`US`
console.log("The desired location  is: ",location);
console.log(typeof location);//string

let ch='p';
console.log(ch);//p
console.log(typeof ch);//string

// template string usecase: where ever we need to store multiple line statements
//json (java script object notation) json string etc json payload we store in json string 

const profile=`Hi My name is Anu Sharma and i am having 10 years of experience
in IT and fintech`;
console.log(profile);
console.log(typeof profile);

//How to read data from external variable
// for string with "" or ''
let currentyear=2026;
console.log("current year is: "+currentyear);//current year is 2026
console.log("current year is: ",currentyear);//current year is 2026

//read this data into template string from external variable, syntax ${variable name}
console.log(`current year is: ${currentyear}`);//current year is 2026

console.log("--------------Undefined type---------");
/*
Undefined:
===========
-If variable declare without any initialization then value of variable and type of variable 
will be undefined

-In Javascript default values are not there, it is always undefined

*/
let age;
console.log("Age is "+age);
console.log(typeof age);//undefined

console.log("---------NULL data type----------");
/*
NULL means data which is not known or sometime we specify data as null or unknown
*/

let address=null;
console.log("user address is: "+address);
console.log(typeof address);//object
//there is a legacy bug in the javascript legacy it stores null as an object so many application
//developed on java(intentional absence of value)

console.log("---------bigint-------");

//if you want to store large number information number type we need big int other wise
//it will store in exponential form, execute the below code to see

let num=84989038493849023894839;
console.log("The number is"+num);
console.log (typeof num);

//bigint: for bigint number use suffix n 
let bignumber=84989038493849023894839n;
console.log("The number is"+bignumber);
console.log (typeof bignumber);

let num2=90n;
console.log("The number is"+num2);
console.log (typeof num2);

console.log("----------Symbol Type--------");
/*
=====Symbol======
-Symbol is primitive data type used to create unique identifier
-if is applicable for object
-To declare unique keys into js object we use symbol type

====Object====
//Any real time entity which has state and behaviour that is object
//object is instance of class
//object is non primitive data type

How many ways are there in java script to declare an object 
===========================================================
1)  object literal: key value pair
2) class level object (ES6)
3) constructor function
4) prototype based object

note: object is logical and physicl entity
*/
console.log("--------js literal object-------");

let user={};
console.log(user);//{}
console.log (typeof user);//object

let person={
    id:101,
    fname:"Jay"
}
console.log(person);
console.log(typeof person);

//CRUD operation created,read,update,delete

/*
1. dot notation
objectname.keyname

2. Square bracket notation
objectname=['key'];
bydefault all keys are string type
*/
//how to read properties from object
console.log(person.id);
console.log(person.fname);
console.log(person['id']);
console.log(person['fname']);

//how to add new property in current object
person.address="pune";
console.log(person);

//Any property without value we cannot add in literal object
person.phno;
console.log(person);

//modify any existing property from object
person.address='Bombay';
console.log(person);

//how to delete any property
delete person.address;
console.log(person);