let form = document.getElementById("admissionForm");
form.addEventListener("submit", function (Event){
    Event.preventDefault();
let formDate = new FormData(form);
console.log(formDate);


formDate.get("fname");

formDate.get("Phone");
formDate.get("address");
formDate.get("City");
formDate.get("cv");
formDate.get("confirmation");
formDate.get("gender");
formDate.get("profile");
formDate.get("dob");
formDate.get("age");

let data = Object.fromEntries(formDate.entries());
console.log(data);

});
