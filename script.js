import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


const firebaseConfig = {
    apiKey: "AIzaSyAijRkM4SEKzdByK46HB5JMEknS5Mc649g",
    authDomain: "membership-system-efde1.firebaseapp.com",
    projectId: "membership-system-efde1",
    storageBucket: "membership-system-efde1.firebasestorage.app",
    messagingSenderId: "674231503671",
    appId: "1:674231503671:web:806f049258e6f9055c28b2",
    measurementId: "G-FPCEFV5Z9F"
  };



const app = initializeApp(firebaseConfig);

const db = getFirestore(app);


document.getElementById("memberForm")
.addEventListener("submit", async function(e){

e.preventDefault();

const name = document.getElementById("name").value;

const address = document.getElementById("address").value;

const aadhaar = document.getElementById("aadhaar").value;

const dob = document.getElementById("dob").value;

const mobile = document.getElementById("mobile").value;

const referral = document.getElementById("referral").value;

const paymentFile = document.getElementById("paymentScreenshot").files[0];

if(referral !== ""){

const snapshot = await getDocs(collection(db,"members"));

let mobileExists = false;

let validReferral = false;

snapshot.forEach((doc)=>{

  if(doc.data().myReferral == referral){

    validReferral = true;

  }

   if(doc.data().mobile == mobile){

    mobileExists = true;

  }


});

if(mobileExists){

  alert("Mobile Number Already Registered");

  return;

}

if(!validReferral){

  alert("Invalid Referral Code");

  return;

}

}

let paymentImageUrl = "";

if(paymentFile){

paymentImageUrl = await convertToBase64(paymentFile);

}


const memberId = "MEM" + Math.floor(Math.random()*100000);

const myReferral = "REF" + Math.floor(Math.random()*100000);


await addDoc(collection(db,"members"),{

  name,
  address,
  aadhaar,
  dob,
  mobile,
  referral,
  memberId,
  myReferral,
  paymentImageUrl

});


document.getElementById("successBox").innerHTML = `

<h3>Registration Successful</h3>

<p>Member ID: ${memberId}</p>

<p>Your Referral Code: ${myReferral}</p>

<h4>Scan & Pay</h4>

<img src="https://i.postimg.cc/FRCDgF3t/image0-(6).jpg" width="200">

<br><br>

<input type="file" id="paymentScreenshot">

<br><br>

<button id="uploadBtn">
Upload Payment Screenshot
</button>

`;

document.getElementById("uploadBtn").addEventListener("click", async function(){

const file = document.getElementById("paymentScreenshot").files[0];

if(!file){

alert("Please Select Screenshot");

return;

}

const base64 = await convertToBase64(file);

await addDoc(collection(db,"payments"),{

memberId,
image: base64

});

alert("Payment Screenshot Uploaded");

});

});

function convertToBase64(file){

return new Promise((resolve,reject)=>{

const reader = new FileReader();

reader.readAsDataURL(file);

reader.onload = ()=> resolve(reader.result);

reader.onerror = error => reject(error);

});

}