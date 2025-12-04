let form=document.querySelector("#form")
let input=document.querySelectorAll(".formGrp input")
let userName=document.querySelector("#userName")
let Email=document.querySelector("#Email")
let PassWord=document.querySelector("#PassWord")
let Retype=document.querySelector("#Retype")


form.addEventListener("submit", (e) => {
  e.preventDefault();

  input.forEach(inputs => {
    if (inputs.value=== "") {
      inputs.parentElement.classList.add("required");
      inputs.parentElement.classList.remove("success");
    } else {
      inputs.parentElement.classList.add("success");
      inputs.parentElement.classList.remove("required");
    }
  });

if (Email.value!==""){
  let invalue=Email.value;
if (!invalue.includes("@")||!invalue.includes(".")){
      Email.parentElement.classList.add("required");
      Email.parentElement.classList.remove("success");
      Email.parentElement.querySelector("p").innerText="Invalid Email Format"
}
}

if (PassWord.value!==""&& Retype.value!==""){
  if (PassWord.value!==Retype.value){
          Retype.parentElement.classList.add("required");
          Retype.parentElement.classList.remove("success");
          Retype.parentElement.querySelector("p").innerText="Password does not match"
  }

}


});























