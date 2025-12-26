const buttons = document.querySelectorAll('.button');
console.log(buttons);
const body = document.querySelector("body")
console.log(body)
buttons.forEach(function(button){
    console.log(button)
    button.addEventListener('click' ,function(u){
        console.log(u)
        console.log(u.target)
        switch (u.target) {
              case green:
                body.style.backgroundColor = u.target.id;
                 break;
                 case white:
                body.style.backgroundColor = u.target.id;
                 break;
                 case yellow:
                body.style.backgroundColor = u.target.id;
                 break;
                 case blue:
                body.style.backgroundColor = u.target.id;
                 break;
        
            default:
                break;
        }
    
    });
});
 // if (u.target.id === 'green'){
        //     body.style.backgroundColor = u.target.id;
        // }
        // if (u.target.id === 'white'){
        //     body.style.backgroundColor = u.target.id;
        // }
        // if (u.target.id === 'yellow'){
        //     body.style.backgroundColor = u.target.id;
        // }
        // if (u.target.id === 'blue'){
        //     body.style.backgroundColor = u.target.id;
        // }
