
function slideUpToPayments(name) {
    document.getElementById('recipient-name').innerText = name;
        document.getElementById('payment-app').classList.add('active-payment');
}

function slideDownToStart() {
    document.getElementById('payment-app').classList.remove('active-payment');
}