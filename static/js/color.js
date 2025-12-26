const randomcolor = function(){
    const hex = '123456789ABCDEF';
    let color = '#';
    for (let i= 0; i<6; i++){
        color += hex[Math.floor(Math.random() * 16)];   
    }
    return color;
    // console.log(randomcolor);
};
let intervalid;
console.log(randomcolor());
const startchangingcolor = function(){
     intervalid = setInterval(changeBgColor,100);
}
const stopchangingcolor = function(){
    clearInterval(intervalid);
}

function changeBgColor(){
        document.body.style.backgroundColor = randomcolor();
}
document.getElementById('start').addEventListener('click' , startchangingcolor);
document.getElementById('stop').addEventListener('click' , stopchangingcolor);

