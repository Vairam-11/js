// window.alert("hello Chan");

// document.write("20");
// document.getElementById('para').innerHTML="Hello Chan";

// var a=40;
// var b=60; //global variable

// document.getElementById('para').innerHTML=a+b;

// if(true){
//     var x=100;
// }
// if(true){
//     let y=200;  //local variable
//     document.getElementById('para2').innerHTML=y;//can access
// }

// document.getElementById('para').innerHTML=x;
// document.getElementById('para2').innerHTML=y;//can't access

// var age=18;
// var weight=160;
// if(age>18){
//     if(weight>120){
//     document.getElementById('para').innerHTML="He is Eligible to Jump";
// }
// else {
//     document.getElementById('para').innerHTML="You will dead";
// }
// }
// else{
//     document.getElementById('para').innerHTML="He is Eligible to Jump";
// }

// var mn=3;
// switch(mn){
//     case 1:
//          document.getElementById('para').innerHTML="January";
//          break;
//     case 2:
//          document.getElementById('para').innerHTML="February";
//          break;
//     case 3:
//          document.getElementById('para').innerHTML="March";
//          break;
//     case 4:
//          document.getElementById('para').innerHTML="April";
//          break;     
//     default:
//          document.getElementById('para').innerHTML="Invalid Input";
//          break;               
// }


// var sr=1;
// var er=20;
// for(var i=1;i<=20;i++){
//     document.getElementById('para').innerHTML+=i+" ";
// }

// const Array=["Makesh","Kavin","Chan","Hari"];
// document.getElementById('para').innerHTML=Array[2];

// function add(a,b){
//     return a+b;
// }
// var a=50;
// var b=50;
// var c=add(a,b);
// document.getElementById('para').innerHTML=c;
while(true){
var a=parseInt(prompt("1st Number"));
var b=parseInt(prompt("2nd Number"));
var op=prompt("operator");
var res;
// if(op.toLowerCase()==='exit'){
//     console.log('calculator closed');
//     break;
// }

if(op==='+'){
    res=a+b;
    document.getElementById('output').innerHTML+='Output is '+ res;
    break;
}
else if(op==='-'){
    res=a-b;
    document.getElementById('output').innerHTML+='Output is '+ res;
    break;
}
else if(op==='*'){
    res=a*b;
    document.getElementById('output').innerHTML+='Output is '+ res;
    break;
}
else if(op==='/'){
    res=a/b;
    document.getElementById('output').innerHTML+='Output is '+ res;
    break;
}
else{
    res="invalid Operator"
}
}