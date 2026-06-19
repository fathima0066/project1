 
 //sign up button 
document.getElementById("btn")
function btn(){
 alert("Loading.");
}
  
  //Login button 
document.getElementById("btn")
function Btn(){
 alert("Successful.");
}
  
  function playTada(btn) {
  btn.classList.remove("tada"); // reset animation
  void btn.offsetWidth; // reflow trick (restart animation)
  btn.classList.add("tada");
  }