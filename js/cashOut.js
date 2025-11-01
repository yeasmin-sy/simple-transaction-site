document.getElementById("cashOut-btn").
    addEventListener("click", function (event) {
        event.preventDefault();
        const cashAmount = document.getElementById("input-cash-amount").value;
        const pinNumber = document.getElementById("pin-number").value;
         if(pinNumber === '1122'){
            const currentBalance = document.getElementById("account-balance").innerText;
            
            const newBalance = currentBalance - cashAmount;
             document.getElementById("account-balance").innerText = newBalance;
         }
         else{
            alert("failed to transaction.please enter valid information");
         }
    })