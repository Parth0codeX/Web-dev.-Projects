const form = document.getElementById("registration-form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const isRequiredValid = checkRequired([username, email, password, confirmPassword]);
    let isFormValid = isRequiredValid;

  if (isRequiredValid) {
    const isUsernameValid = checkLength(username);
    const isEmailValid = checkEmail(email);
    const isPasswordValid = checkLength(password);
    const isPasswordsMatch = checkPasswordsMatch(password, confirmPassword);
    isFormValid = isUsernameValid && isEmailValid && isPasswordValid && isPasswordsMatch;
  }
  if(isFormValid)
  {
    alert("Your registration is completed 🤗");
    form.reset();
    document.querySelectorAll(".form-group").forEach((grp=>{grp.className="form-group";}));
  }
 
})
function checkLength(input)
{
    if(input.value.length>15)
    {
        showerror(input,`${input} Length must be less than 15 characters.`)
        return false;
    }
    if(input.value.length<=3)
    {
       showerror(input,`${input} Length must be more than 3 characters.`) 
       return false;
    }
    else
    {
        showsuccess(input);
        return true;
    }
}


function checkEmail(email) {
  // Email regex that covers most common email formats
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(email.value.trim())) {
    showsuccess(email);
    return true;
  } else {
    showerror(email, "Email is not valid");
    return false;
  }
}

function checkPasswordsMatch(input1, input2) {
  if (input1.value !== input2.value) {
    showerror(input2, "Passwords do not match");
    return false;
  }
  return true;
}

function checkRequired(inputArray)
{
  let isvalid = true;
 inputArray.forEach(input => {
    if(input.value.trim()==="")
    {
        showerror(input,`${format(input)} is Required.`);
        isvalid= false;
    }
    else{
        showsuccess(input);       
    }
    
 });
 return isvalid;
}
function format(input)
{
    return input.id.charAt(0).toUpperCase()+input.id.slice(1);
}
function showerror(input,message)
{
    const formGroup = input.parentElement;
    formGroup.className = "form-group error";
    const small = formGroup.querySelector("small");
    small.innerText=message;
}

function showsuccess(input)
{
    const formGroup = input.parentElement;
    formGroup.className = "form-group success"
}
