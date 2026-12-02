// Part 1: if conditions and loops only

//question 1
// let number;
// number=prompt("enter the number");
// console.log("the number = " + number);

//question 2
// let number;
// number=prompt("enter the number");
// if(number%3==0&&number%4==0)console.log("YES");
// else console.log("NO");

//question 3
// let firstNumber,secondNumber;
// firstNumber=prompt("enter the first num");
// secondNumber=prompt("enter the second num");
// if(firstNumber>secondNumber)console.log(firstNumber);
// else if(secondNumber>firstNumber)console.log(secondNumber);

//question 4
// let number;
// number=prompt("enter the number");
// if(number<0)console.log("negative");
// else console.log("positive");

//question 5
// let firstNumber,secondNumber,thirdNumber;
// firstNumber=prompt("enter the first num");
// secondNumber=prompt("enter the second num");
// thirdNumber=prompt("enter the third num");

// if(firstNumber>secondNumber&&firstNumber>thirdNumber&&thirdNumber<=secondNumber)
//     console.log(firstNumber+  " is the max and "+thirdNumber+" is the min");
// else if(firstNumber>=secondNumber&&firstNumber>=thirdNumber&&secondNumber<=thirdNumber)
//     console.log(firstNumber+  " is the max and "+secondNumber+" is the min");
// else if(secondNumber>=firstNumber&&secondNumber>=thirdNumber&&firstNumber<=thirdNumber)
//         console.log(secondNumber+  " is the max and "+firstNumber+" is the min");
// else if(secondNumber>=firstNumber&&secondNumber>=thirdNumber&&thirdNumber<=firstNumber)
//         console.log(secondNumber+  " is the max and "+thirdNumber+" is the min");
// else if(thirdNumber>=firstNumber&&thirdNumber>=secondNumber&&firstNumber<=secondNumber)
//         console.log(thirdNumber+  " is the max and "+firstNumber+" is the min");
// else if(thirdNumber>=firstNumber&&thirdNumber>=secondNumber&&secondNumber<=firstNumber)
//         console.log(thirdNumber+  " is the max and "+secondNumber+" is the min");

//question 6
// let number;
// number=prompt("enter the number");
// if(number%2==0)console.log("even");
// else console.log("odd");

//question 7
// let letter;
// letter=prompt("enter the letter");
// if(letter=='a'||letter=='e'||letter=='i'||letter=='o'||letter=="u"||letter=='A'||letter=='E'||letter=='I'||letter=='O'||letter=='U')
//     console.log("vowel");
// else  console.log("consonant");

//question 8
// let number;
// number=prompt("enter the number");
// for (let i = 1; i <=number; i++) {
//     console.log(i);
// }

//question 9
// let number;
// number=prompt("enter the number");
// for (let i = 1; i <=12; i++) {
//     console.log(i*number);
// }

//question 10
// let number;
// number=prompt("enter the number");
// for (let i = 1; i <=number; i++) {
//     if(i%2==0)console.log(i);
// }

//question 11
// let number,power;
// number=prompt("enter the number");
// power=prompt("enter the power");
// let result=1;
// for (let i = 1; i <=power; i++) {
//     result*=number;
// }
// console.log(result+ " or "+number**power);

//question 12
// let subjectOne,subjectTwo,subjectThree,subjectFour,subjectFive;
// subjectOne=prompt("enter mark of subject one");
// subjectTwo=prompt("enter mark of subject 2");
// subjectThree=prompt("enter mark of subject 3");
// subjectFour=prompt("enter mark of subject 4");
// subjectFive=prompt("enter mark of subject 5");
// let total=0;
// total+=parseInt(subjectFive);
// total+=parseInt( subjectFour);

// total+=parseInt(subjectOne);
// total+=parseInt(subjectThree);
// total+=parseInt(subjectTwo);
// let avarage=total/5;
// let percentage=total/500*100;
// console.log("total: "+total+", average: "+avarage+ ", percentage: "+percentage+"%");

//question 13
// let month;
// month=prompt("enter the month");
// if(month==2)console.log(28+" days");
// else if(month==3||month==7||month==8||month==12||month==10)console.log(31+" days");
// else console.log(30+" days");

//question 14
// for(let i=1;i<=5;i++)
// {
//     let subject;
//     subject=prompt("enter the mark");
//     let percentage=subject/100*100;
    
//     // A 90–100, B 80–90, C 70–80, D 50–70, F under 50
//     if(subject>=90)console.log("A"+" "+percentage+"%");
//     else if(subject>=80)console.log("B"+" "+percentage+"%");
//     else if(subject>=70)console.log("C"+" "+percentage+"%");
//     else if(subject>=50)console.log("D"+" "+percentage+"%");
//     else console.log("F"+" "+percentage+"%");
// }

// Part 2: switch only
//question 15
// let number;
// number=prompt("enter the number");
// switch (true) {
//     case number==0:
//         console.log("ZERO");
//         break;
//     case number>0:
//         console.log("POSITIVE");
//         break;
    
//     default:
//         console.log("NEGATIVE");
//         break;
// }

//question 16
// let numberOne , operator,numberTwo;
// numberOne=prompt("enter the first");
// numberTwo=prompt("enter the secind");
// operator=prompt("enter the operator");
// let result=0;
// switch (operator) {
//     case '+':
//         result=parseInt( numberOne)+parseInt(numberTwo);
//         break;
//     case '-':
//         result=numberOne-numberTwo;
//         break;
//     case '*':
//         result=numberOne*numberTwo;
//         break;
//         case '/':
//             result=numberOne/numberTwo;
//             break;
//     default:
//         break;
// }
// console.log(result);

//question 17
// let day;
// day=prompt("enter the day");
// switch (day) {
//     case "1" :
//         console.log("sat");
//         break;
//     case "2" :
//         console.log("son");
//         break;
//     case "3" :
//         console.log("mon");
//         break;
//     case "4" :
//         console.log("tue");
//         break;
//     case "5" :
//         console.log("wed");
//         break;
//     case "6" :
//         console.log("thu");
//         break;
//     case "7" :
//         console.log("fri");
//         break;
//     default:
//         break;
// }

//while and do...while loops
////question 18
// let i=10;
// while(i>0)
// {
//     console.log(i);
//     i--;
// }

//question 19
// let number;
// number=prompt("enter the number");
// let sum=parseInt(number);
// while (number--) {
//     sum+=number;
// }
// console.log(sum);

//question 20
// let number;
// do {
//     number=prompt("enter the number")
// } while (number<=0)
// console.log(number);

//question 21
// let number,sum=0;
// undefined
// do {
//     number=prompt("enter");sum+=parseInt(number);
// } while (number!=0)
// 10
// console.log(sum);

//Coding questions
//question 1
// let number="123";
// number=parseInt(number)+7;
// console.log(number);

//question 2
// let number=prompt("enter");
// if(number==false)
// console.log("invalid");

//question 3
// for (let i = 1; i < 11 ;i++) {
//     if(i%2==0)continue;
//     console.log(i);
// }

//question 4
// let array=[];
// for(let i=0;i<5;i++)
// {
//     let number=prompt("enter");
//     array.push(number);
// }
// let nweArray=array.filter((n)=> n%2==0);
// for (let i = 0; i < nweArray.length; i++) {
//     console.log(nweArray[i]);
// }

//question 5
// let array=[];
// for(let i=0;i<5;i++)
// {
//     let string=prompt("enter");
//     array.push(string);
// }
// let nweArray=array.map((n) => n.length);
// for (let i = 0; i < nweArray.length; i++) {
//     console.log(nweArray[i]);
// }

//question 6
// let number=prompt("enter");
// function check(number) {
//     if(number%3==0&&number%5==0)console.log("divisible by both");
// }
// check(number);

//question 7
// let number=prompt("enter");
// let numberSquare=(number) => number*number; 
// console.log(numberSquare(number));

//question 8
// let numbers=[1,2,3];
// let sum = (num1,num2,num3) => num1+num2+num3;
// console.log(sum(numbers[0],numbers[1],numbers[2])); 

//question 9
// let numbers=[1,23, 7, 2, 4];
// let maxNumber = (array) => {
//     let max=-1;
//     for (let i = 0; i < array.length; i++) {
//         if(array[i]>max)max=array[i];
//     }
//     return max;
// }

// console.log(maxNumber(numbers));

//question 10
// let string=prompt("enter");
// let getWords = (string) => {
//     let words=[],tempWord="";;
//     for(let i =0;i<string.length;i++)
//     {
//         if(string[i]==' ')words.push(tempWord),tempWord="";
//         else tempWord+=string[i];
//     }
//     words.push(tempWord);
//     return words;
// }
// console.log(getWords(string));

//Essay questions
//question 1
// for each is a function for the array which apply a function on each element, it doesn't have break or continue;
// use for each to apply particular process to each element
// for of is a loop like for loop that can itirate over objects like array or string and like regular loop can use break or continue;
// use for of to itirate over array to find some elemnt or check some condition and don't need to apply something to each element

//question 2
// example :
// console.log(x); // ReferenceError: 'x' not initialized yet
// let x = 5; // x is declared and initialized here

// the difference between hoisting and TDZ is that hoisting refers to the behavior of moving declarations to the top of their scope, 
// while TDZ refers to the period of time between the start of the block and the point where the variable is declared, during which the variable cannot be accessed.

//question 3
// == => compare value
// === => compare type & value

//question 4
// type conversion : convert the data type manually by the programmer like:
// Number(string)
// Boolean(number)
// type coercion: js convert automaticlly like:
// number - string // js will convert string to number
// number + string// will convert num to string
// bool +num//bool will converted to num