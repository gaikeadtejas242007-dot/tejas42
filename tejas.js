let input=document.querySelector("input");
console.log(input);
let button=document.querySelectorAll("button");
console.log(button);
let length=button.length;
console.log(length);

for(let i=0;i<length;i++){
    button[i].addEventListener("click", ()=>{
        let valu=button[i].innerText;
        if(valu==="="){
             try {
                 input.value = eval(input.value);
             } catch {
                 input.value = "Error";
             }
        }
        else if(valu==="CE"){
            input.value=" ";

        }
        else if(valu==="C"){
            input.value=input.value.slice(0,-1);
        }
       
        else{
            input.value+=valu;


        }
       
            
        

    })

}