const accountData = {
    accountNumber: "1234567890",
    pin: "1234",
    balance: 10000,
    minimumBalance: 1000
};

function login() {
    if (
        document.getElementById("account").value !== accountData.accountNumber ||
        document.getElementById("pin").value !== accountData.pin
    ) {
        alert("Invalid Account Number or PIN");
        return;
    }

    document.getElementById("login").classList.add("hidden");
    document.getElementById("transaction").classList.remove("hidden");
}

function withdraw() {
    const amount = parseFloat(document.getElementById("amount").value);

    if (isNaN(amount) || amount <= 0) {
        alert("Invalid withdrawal amount");
        return;
    }

    if (accountData.balance - amount < accountData.minimumBalance) {
        alert("Minimum balance of ₹1000 must be maintained");
        return;
    }

    accountData.balance -= amount;
    generateReceipt("Withdrawal", amount);
}

function deposit() {
    const amount = parseFloat(document.getElementById("amount").value);

    if (isNaN(amount) || amount <= 0) {
        alert("Invalid deposit amount");
        return;
    }

    accountData.balance += amount;
    generateReceipt("Deposit", amount);
}

function generateReceipt(type, amount) {
    const now = new Date();

    const receipt =
`ATM TRANSACTION RECEIPT
----------------------------
Account Number : ${accountData.accountNumber}
Transaction    : ${type}
Amount         : ₹${amount}
Date & Time    : ${now.toLocaleString()}
Available Bal  : ₹${accountData.balance}
----------------------------`;

    document.getElementById("receiptText").textContent = receipt;
    document.getElementById("receipt").classList.remove("hidden");

    sendEmail(receipt);
}

function sendEmail(receipt) {
    emailjs.send(
        "service_at6slxc",        // ✅ YOUR service ID
        "template_1tgvn7g",       // ✅ YOUR template ID
        {
            receipt: receipt,
            to_email: "22070603@ycce.in"
        }
    )
    .then(() => {
        alert("Receipt sent to email successfully");
    })
    .catch((error) => {
        alert("Email failed: " + error.text);
    });
}
