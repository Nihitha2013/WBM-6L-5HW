var balance = 0;

function credit() {
    var num = Number(document.getElementById("example").value);
    balance += num;
    document.getElementById("result").innerHTML = "Your Account Balance is Rs." + balance;
}

function debit() {
    var num = Number(document.getElementById("example").value);

    if (num > balance) {
        alert("Insufficient balance! You cannot debit more than Rs." + balance);
    } else {
        balance -= num;
        document.getElementById("result").innerHTML = "Your Account Balance is Rs." + balance;
    }
}