/*
* get the button and add event handler
* get the addMoney 
* get the pin
* verify the pin
* then add the addMoney with currentBalance
* update the DOM/UI
*/

document.getElementById("add-money-btn").
    addEventListener("click", function (event) {
        event.preventDefault();
        const addMoney = document.getElementById("input-add-money").value;
        const pinNumber = document.getElementById("input-pin-number").value;
        if (pinNumber === "1122") {
            const currentBalance = document.getElementById("account-balance").innerText;

            const newBalance = parseFloat(addMoney) + parseFloat(currentBalance);

            document.getElementById("account-balance").innerText = newBalance;

        }
        else {
            alert("failed to add money");
        }
    })