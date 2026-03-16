window.onload = function () {
  setTimeout(function () {
    document.getElementById("preloader").style.display = "none";
    document.getElementById("content").style.display = "block";
  }, 2000);
};

// document.getElementById("show-items").addEventListener("click", function () {
//   document.getElementById("items").style.display = "block";
// });

// document.getElementById("cut").addEventListener("click", function () {
//   document.getElementById("items").style.display = "none";
// });






let icon = document.getElementById("show-items");
let items = document.getElementById("items");
let cut = document.getElementById("cut");

icon.addEventListener("click", function check() {
  if (window.innerWidth > window.innerHeight) {
    document.querySelector(".menueitems").style.display = "none";
  } else {
    document.querySelector(".menueitems").style.display = "block";
  }
  window.addEventListener("resize", check);
  window.addEventListener("load", check);
});

cut.addEventListener("click", function ndisplay() {
  items.style.display = "none";
  if (window.innerWidth > window.innerHeight) {
    document.querySelector(".menueitems").style.display = "none";
  } else {
    document.querySelector(".menueitems").style.display = "none";
  }
  window.addEventListener("resize", ndisplay);
  window.addEventListener("load", ndisplay);
});