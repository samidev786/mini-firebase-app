firebase.auth().onAuthStateChanged((user)=>{
if(user && !localStorage.getItem("justSignUp")){
  window.location.href = "dasboard.html";
}
localStorage.removeItem("justSignUp")
})

const register = async (event) => {
   
   event.preventDefault(); //stop page to reload
try{
   let btn = document.querySelector("button");
  let loader = document.getElementById("loaderGif");
  let anchor = document.querySelector("a");
    // access the values 
let email = document.getElementById("emailInput").value;
let password = document.getElementById("passwordInput").value;
let name = document.getElementById("nameInput").value;
let number = document.getElementById("numberInput").value;
let dob = document.getElementById("dobInput").value;
let file = document.getElementById("fileInput").files[0];
if(file.size/1024/1024 >2) { 
  Toastify({
  text: "Image size must be less than 2 Mb",
  duration: 3000,
  // destination: "https://github.com/apvarun/toastify-js",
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
}else{

const auth = firebase.auth();
localStorage.setItem("justSignUp","true")
const userData = await auth.createUserWithEmailAndPassword(email,password);
auth.signOut()
loader.style.display = "inline";
btn.style.display = "none";
anchor.style.display = "none"
let uid = userData.user.uid;
let imgUrl = await uploadToCloudinary(file);
const user = {
  name:name,
  email:email,
  DOB:dob,
  number:number,
  imgUrl:imgUrl
}
await firebase.database().ref(`ECOM(3)/users/${uid}`).set(user)
Toastify({
  text: "Sign up success!",
  duration: 3000,
  // destination: "https://github.com/apvarun/toastify-js",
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
  window.location.href = "login.html";
  loader.style.display = "none";
btn.style.display = "inline";
anchor.style.display = "inline"

},2000)
}
}
catch(error){
  Toastify({
  text: error.message,
  duration: 3000,
  // destination: "https://github.com/apvarun/toastify-js",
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
anchor.style.display = "inline"

}
}

const uploadToCloudinary = async (img) => {
try{
  const formdata = new FormData();
formdata.append("file", img);
formdata.append("upload_preset", "project-3");

const requestOptions = {
  method: "POST",
  body: formdata,
  redirect: "follow"
};

const response = await fetch("https://api.cloudinary.com/v1_1/dzvyaksk9/image/upload", requestOptions)
const jsonFormat = await response.json();
let secureUrl = jsonFormat.secure_url
console.log(secureUrl);
return secureUrl;
}catch(err){
  Toastify({
  text: err.message,
  duration: 3000,
  // destination: "https://github.com/apvarun/toastify-js",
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
}
 
}