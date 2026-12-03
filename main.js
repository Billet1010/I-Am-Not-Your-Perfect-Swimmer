


const bar = document.getElementById("bar");

const scroll = document.getElementById("scroll");
const fish = document.getElementById("fish");

let fullDocumentHeight = Math.max(
  document.body.scrollHeight,
  document.documentElement.scrollHeight,
  document.body.offsetHeight,
  document.documentElement.offsetHeight,
  document.body.clientHeight,
  document.documentElement.clientHeight
) - window.innerHeight;

document.addEventListener("scroll", () => {

  updateScrollBar();

});

window.addEventListener("resize", () => {
  fullDocumentHeight = Math.max(
    document.body.scrollHeight,
    document.documentElement.scrollHeight,
    document.body.offsetHeight,
    document.documentElement.offsetHeight,
    document.body.clientHeight,
    document.documentElement.clientHeight
  ) - window.innerHeight;

  updateScrollBar();
  
  console.log("updated");

});

function updateScrollBar(){

  const scrollPercentage = (window.scrollY) / (fullDocumentHeight) * 95;
  scroll.style.top = `${scrollPercentage - 100}%`;

}

bar.addEventListener("mouseenter", () => {

  fish.style.transform = "rotate(270deg)";

});

bar.addEventListener("mouseleave", () => {

  fish.style.transform = "rotate(0deg)";

});

bar.addEventListener("click", () => {
  // Handle click event

  window.scroll({
    top: 0,
    left: 0,
    behavior: "smooth"
  });

});


window.addEventListener("load", () => {
  document.querySelectorAll("#title span").forEach((letter, i) => {
    letter.style.setProperty("--i", i);
  });
  document.querySelectorAll("#title span.fontChange").forEach((letter, j) => {
    letter.style.setProperty("--j", j);
  });

});





const slide1 = document.getElementById("slide1");
const slide2 = document.getElementById("slide2");
const slide3 = document.getElementById("slide3");
const slide4 = document.getElementById("slide4");
const slide5 = document.getElementById("slide5");
const slide6 = document.getElementById("slide6");

const waves = document.getElementById("waves");


const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
          waves.style.transform = `translateY(${mapping[entry.target.id]})`;
        }
    });
}, {threshold: 0.5});


const mapping = {
  slide1: "0vh",
  slide2: "100vh",
  slide3: "200vh",
  slide4: "300vh",
  slide5: "400vh",
  slide6: "500vh"
};

const textMapping = {
}


function addClass(add, remove, entry){

  entry.classList.remove(add, remove);
  void entry.offsetWidth; // Force the animation state to reset
  entry.classList.add(add);
}


observer.observe(slide1);
observer.observe(slide2);
observer.observe(slide3);
observer.observe(slide4);
observer.observe(slide5);
observer.observe(slide6);

