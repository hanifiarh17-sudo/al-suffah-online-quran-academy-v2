// ==============================
// AL SUFFAH ONLINE QURAN ACADEMY
// script.js
// ==============================

// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if(menuBtn){

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

}

// Sticky Header

const header=document.querySelector(".header");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

header.style.boxShadow="0 10px 25px rgba(0,0,0,.15)";
header.style.padding="14px 8%";

}else{

header.style.boxShadow="0 10px 25px rgba(0,0,0,.08)";
header.style.padding="18px 8%";

}

});

// Scroll Animation

const cards=document.querySelectorAll(".about-box,.course-card,.price-card");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

},{threshold:.2});

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(40px)";
card.style.transition=".7s";

observer.observe(card);

});

// Back To Top

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.left="20px";
topBtn.style.bottom="20px";
topBtn.style.width="50px";
topBtn.style.height="50px";
topBtn.style.borderRadius="50%";
topBtn.style.border="none";
topBtn.style.background="#d4af37";
topBtn.style.color="#000";
topBtn.style.fontSize="22px";
topBtn.style.display="none";
topBtn.style.cursor="pointer";
topBtn.style.zIndex="999";

window.addEventListener("scroll",()=>{

topBtn.style.display=(window.scrollY>300)?"block":"none";

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

};

// Contact Form

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank you! We will contact you soon.");

form.reset();

});

}

// Language Button

let lang="en";

const translations={

en:{

title:"Learn Quran Online With Qualified Quran Teacher",

text:"One-to-One Online Quran Classes for Kids & Adults Worldwide. Learn Noorani Qaida, Quran Reading, Tajweed, Hifz and Islamic Studies from the comfort of your home."

},

ur:{

title:"مستند استاد کے ساتھ آن لائن قرآن سیکھیں",

text:"بچوں اور بڑوں کے لیے دنیا بھر میں ون ٹو ون آن لائن قرآن کلاسز۔ نورانی قاعدہ، ناظرہ، تجوید، حفظ اور اسلامیات گھر بیٹھے سیکھیں۔"

}

};

const langBtn=document.querySelector(".lang-btn");

if(langBtn){

langBtn.addEventListener("click",()=>{

lang=(lang==="en")?"ur":"en";

document.querySelector(".hero h1").innerText=translations[lang].title;

document.querySelector(".hero p").innerText=translations[lang].text;

});

}

// Footer Year

const copy=document.querySelector(".copyright");

if(copy){

copy.innerHTML=`© ${new Date().getFullYear()} Al Suffah Online Quran Academy. All Rights Reserved.`;

}

console.log("Al Suffah Online Quran Academy Loaded Successfully.");