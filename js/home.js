/*step-01: add an event handler on add money button
   prevent page reload after form submit
 */
/*
step-02: get money to be added to the account balance
*/

/*
step-03: get the PIN number provided
*/
/*
step-04: verify the pin number
*/
/*
step-05:get the current balance
*/
/*
step-06:add addMoney with accountBalance
*/
/*
step-07:update balance in the UI
*/
document.getElementById("add-money-btn").
    addEventListener("click", function (event) {
        // prevent page reload after form submit
        event.preventDefault();

        const addMoney = document.getElementById("input-add-money").value;
        const pinNumber = document.getElementById("input-pin-number").value;

        // wrong way to validate pin number
        if (pinNumber === '1312') {
            const accountBalance = document.getElementById("account-balance").innerText;
            const newBalance = parseFloat(accountBalance) + parseFloat(addMoney);
            document.getElementById("account-balance").innerText = newBalance;
        }
        else {
            alert("failed to add money.");
        }
    })