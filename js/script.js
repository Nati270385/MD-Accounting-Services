// VAT Calculator

function calculateVAT(){

let amount =
parseFloat(
document.getElementById("amount").value
);

if(isNaN(amount)){

document.getElementById("result").innerHTML =
"Please enter a valid amount.";

return;

}

let vat = amount * 0.20;

let total = amount + vat;

document.getElementById("result").innerHTML =

"VAT (20%): £" +
vat.toFixed(2) +

"<br>Total Amount: £" +
total.toFixed(2);

}


// Contact Form

document.addEventListener(
"DOMContentLoaded",
function(){

const form =
document.getElementById("contactForm");

if(form){

form.addEventListener(
"submit",
function(event){

event.preventDefault();

alert(
"Thank you for contacting MD Accounting Services. We will respond shortly."
);

form.reset();

}
);

}

}
);