
function check(){
let ok=true;
nerr.innerText=""; eerr.innerText="";
if(name.value==""){nerr.innerText="Name required";ok=false;}
if(email.value==""){eerr.innerText="Email required";ok=false;}
return ok;
}
