// Today Special
fetch("/api/special")
.then(res => res.json())
.then(data => {
  document.getElementById("specialDish").innerHTML =
  `<h3>${data.name}</h3>
   <img src="${data.image}" width="300" height="200">
   <p>${data.price}</p>`;
});

// Countdown (6 hours)
let end = new Date().getTime() + (6*60*60*1000);
setInterval(()=>{
 let now = new Date().getTime();
 let diff = end - now;
 let h = Math.floor(diff/(1000*60*60));
 let m = Math.floor((diff%(1000*60*60))/(1000*60));
 let s = Math.floor((diff%(1000*60))/1000);
 document.getElementById("countdown").innerHTML = `${h}h ${m}m ${s}s`;
},1000);

// Carousel
let i=0;
setInterval(()=>{
 i=(i+1)%3;
 document.querySelector(".slides").style.transform=`translateX(-${i*300}px)`;
},3000);

// First Visit Popup
window.onload = ()=>{
 if(!localStorage.getItem("visited")){
  document.getElementById("popup").style.display="block";
  localStorage.setItem("visited", true);
 }
};

function closePopup(){
 document.getElementById("popup").style.display="none";
}

// Tracking
fetch("/api/tracking")
.then(res=>res.json())
.then(data=>{
 document.getElementById("progress").style.width=data.progress+"%";
});