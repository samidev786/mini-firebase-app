firebase.auth().onAuthStateChanged((user)=>{
if(user){
    window.location.href = "dasboard.html";
}
})
const login = async (event) => {

   try{
    let btn = document.querySelector("button");
  let loader = document.getElementById("loaderGif");
  let anchor = document.querySelector("a");
    event.preventDefault()
    // access the values 
let email = document.getElementById("emailInput").value;
let password = document.getElementById("passwordInput").value;

// signup user here 
const auth = firebase.auth();
await auth.signInWithEmailAndPassword(email,password)
loader.style.display = "inline";
btn.style.display = "none";
anchor.style.display = "none"
  Toastify({
  text: "Login success!",
  duration: 3000,
//   destination: "https://github.com/apvarun/toastify-js",
  newWindow: true,
  close: true,
  gravity: "top", // `top` or `bottom`
  position: "left", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
  },
  onClick: function(){} // Callback after click
}).showToast();
setTimeout(()=>{
loader.style.display = "none";
btn.style.display = "inline";
anchor.style.display = "inline"
    window.location.href = "dasboard.html";
},2000)
}
catch(e){
  Toastify({
  text: e.message,
  duration: 3000,
//   destination: "https://github.com/apvarun/toastify-js",
  newWindow: true,
  close: true,
  gravity: "top", // `top` or `bottom`
  position: "left", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
  },
  onClick: function(){} // Callback after click
}).showToast();
loader.style.display = "none";
btn.style.display = "inline";
anchor.style.display = "inline";

}

}
