

// -------------------------------------------------------------------------------------------

// change the font Size
let btn1=document.querySelector('#btn-1');
let para1=document.querySelector('#para-1');

btn1.addEventListener('click',()=>{
 
    para1.style.fontSize='12px'
})

// -------------------------------------------------------------------------------------------

// change the color

let btn2=document.querySelector('#btn-2');

btn2.addEventListener('click',()=>{
    document.querySelector('#para-2').style.color='blue';
})
// ------------------------------------------------------------------------------------------

// change the attribute value
let bulbOff=document.querySelector('#btn-off');
let bulbOn=document.querySelector('#btn-on');
let image=document.querySelector('#img');

// ---for bulb off----

bulbOff.addEventListener('click',()=>{
    image.src='images/off.gif';
})

// ---for bulb on----

bulbOn.addEventListener('click',()=>{
    image.src='images/on.gif'
})


// -------------------------------------------------------------------------------------------

// toggle button

let btn3=document.querySelector('#btn-3');
let para3=document.querySelector('#para-3');

btn3.addEventListener('click',()=>{
    para3.classList.toggle('text-blue-500')
})