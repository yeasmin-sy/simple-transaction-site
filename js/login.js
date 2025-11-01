
// set event handler
// document.getElementById("login-button").addEventListener("click",function(event){

//     // prevent default behavior 
//     event.preventDefault(); // remove default browser loading


//     // get the phone number
//     const phone_number = document.getElementById('phone-number');
//     console.log(phone_number.value);

//     // get the pin number
//     const pin_number = document.getElementById('pin-number');
//     console.log(pin_number.value)

//     // this is temporary way. you should not do like this
//     if(phone_number.value === 5 && pin_number.value === 1234){
//        console.log("You are logged in");
//     }
//     else{
//         alert('wrong phone number or wrong pin number');
//     }
// })

// add event listener
document.getElementById('login-button').
    addEventListener("click", function (event) {
        event.preventDefault(); // remove default browser loading

        //get phone number and pin number
        const phoneNumber = document.getElementById("phone-number").value;
        // console.log(typeof(phoneNumber));
        const pinNumber = document.getElementById("pin-number").value;
        // console.log(phoneNumber,pinNumber) ;

        //bad way to validate
        if (phoneNumber === '12345' && pinNumber === '1122') {
            console.log("you are logged in");
            window.location.href="/home.html"
          
        }
        else {
            alert("please enter correct information");
        }
    })