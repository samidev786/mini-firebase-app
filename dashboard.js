document.querySelector(".box").style.display = "none"
  document.querySelector("h1").style.display = "block"
firebase.auth().onAuthStateChanged(async(user)=>{
if(user){
    let uid = user.uid;
  try{
    const data = await firebase.database().ref("ECOM(3)").child("users").child(uid).get();
    const user = data.val(); //convert to json 
    document.getElementById("name").innerText = user.name;
    document.getElementById("email").innerText = user.email;
    document.getElementById("number").innerText = user.number;
    document.getElementById("dob").innerText = user.DOB;
    document.getElementById("img").src = user.imgUrl;
  document.querySelector(".box").style.display = "block";
  document.querySelector("h1").style.display = "none"


  }
  catch(err){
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
else{
    window.location.href = "login.html";
}

})

const logout = () => {
      Toastify({
  text: "logging out...",
  duration: 3000,
  destination: "https://github.com/apvarun/toastify-js",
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
firebase.auth().signOut();
},2000)
    
} 