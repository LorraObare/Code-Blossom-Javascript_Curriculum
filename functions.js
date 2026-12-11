//Function - A function is a piece of code used to perfom a specific task. It lets you group code blocks into small reusable units (so- called encapsulation), which will help you avoid code duplication and improve the structure of the program. In practice, this means you can define a function once and then call it whenever you need to fulfill that task. Think of your code as a lego, made of multiple pieces of code, such as functions. Now just as in real life, when performing a function(task) you might need inputs, so called parameters, and/or you might need to return an output.

//Defining a function
//To define a function, you start with the keyword function, followed by function name, and then a pair of parentheses (). Inside the parentheses, you add any parameters the function needs. This makes the signature of the function. The code to perfomr the desired task goes into the function body, meaning inside the curly braces { }. If your function needs to return a value, the use the keyword return followed by the output.
//Once you declare the code once, you can use it whenever you want.
//Any code we write between the curly brackets, can be reused whenever needed.

//Example

function greet(name) {
  return "Hello, " + name + "!";
}

function greetEveryone () {
  return greet("everyone");
}

//calling a function
//To call the function, simply write the function name, followed by the necessary parameters or empty parenthesis.

//The built in function log() which is used to print a message by writting console.log("text" . In this case, log() is a function provided by the object console, so all the necessary logic used to print a message already comes with the function.
//Example

console.log(greet("Bob")); //Hello, Bob!
console.log(greetEveryone()); //Hello, everyone

//Taking again the rice example
function addWater(saltedWater) {
}
function cook(timeInMinutes) {

  //Now that the functions are defined, we can call them whenever we need them throughout the recipe.
addWater(saltedWater);
  cook(8);
  if(isRiceHard) { 
  addWater(saltedWater/2);
    cook(2);
  }

  //Creating a function to sing Happy Birthday

function happyBirthday() {
  console.log("Happy Birthday to you!");
  console.log("Happy Birthday to you!");
  console.log("Happy Birthday to you!");
  console.log("Happy Birthday dear Lorra");
  console.log("Happy Birthday to you!");
}

  //When we run this program as it is, it currently doesnt do anything. To excecute this code within the function, we have to call the set of codes by its name.

  function happyBirthday() {
  console.log("Happy Birthday to you!");
  console.log("Happy Birthday to you!");
  console.log("Happy Birthday to you!");
  console.log("Happy Birthday dear Lorra");
  console.log("Happy Birthday to you!");
}

happyBirthday();
  //Now the code can be excecuted.
  //You can keep calling this function over and over again.
  //arguments are data that you send to a function
  //We need things called parameters to send an argument.

  function happyBirthday(username, age){
  console.log("Happy Birthday to you!");
  console.log("Happy Birthday to you!");
  console.log("Happy Birthday to you!");
  console.log("Happy Birthday dear Lorra");
  console.log("Happy Birthday to you!");
}

happyBirthday(Laura, 21);  

//Exercise : Write the rice recipe in JavaScript
//Print messages to simulate manual actions and results, like "rice added to the pot", "rice is still hard", "pot removed from the stove", etc.
For waiting time (i.e. during cooking), simply use a loop printing a message to simulate it. In a later section you will learn a proper method for "wait".
In the end your code should have, along with other possible functions, a main function called cookRice(amountOfRice). This is the one to be called in the console with the given amount of rice.  

//Write the recipe
//Print messages to simulate manual actions and results
//Simulate waiting time using loop
//Ensure I have a main function called cookRice(amountOfRice) - This is the one to be called in the console with the given amount of rice.

function cookRice(amountOfRice){
  
const riceRecipe = [
  "rice",
  "water",
  "salt",
  "oil",
];

console.log(riceRecipe);

//The actions
let cookingMethod = [
    "Bring water to boil",
    "wash the rice",
    "add rice to the pot",
    "add oil and salt",
    "bring water to boil",
    ];
console.log(cookingMethod);
console.log("Cooking" + amountOfRice + "cupsOfRice...")  

let minutes =  0;
while (minutes <= 35){
  console.log("Rice is still cooking and hard");
  minutes++;
};
console.log("Rice is ready to serve ma'am");  
}
cookRice(2)
    
  

  
  
  
  
