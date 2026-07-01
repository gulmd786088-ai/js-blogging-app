export const registerFunc = () =>{
    const regForm = document.querySelector(".reg-form");
    const allInput = regForm.querySelectorAll("INPUT");
    regForm.onsubmit = (e)=>{
        e.preventDefault();
        if(allInput[1].value != "" && allInput[2].value != null)
        {
            const obj = {
                name : allInput[0].value,
                email : allInput[1].value,
                password : allInput[2].value,
                mobile : allInput[3].value,
            }
            if(localStorage.getItem(obj.email) === null){
                localStorage.setItem(obj.email,JSON.stringify(obj));
                regForm.reset('');
                swal(
                    "Success",
                    "Registration success !",
                    'success'
                )
            }else{
                swal(
                    "User Exist !",
                    "Already registered !",
                    'warning'
                )
            }
        }else{
            swal(
                "Required",
                "Email and passsword is required !",
                'warning'
            )
        }
        
    }
}