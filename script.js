var down = document.querySelectorAll("#down")
var up = document.querySelectorAll("#up")
var dropDown = document.querySelectorAll(".dropDown")
var close = document.getElementById("close")
var open = document.getElementById("open")

down[0].addEventListener("click", function() {
  down[0].style.display = "none"
  up[0].style.display = "block"
  dropDown[0].style.display = "flex";
})
up[0].addEventListener("click", function() {
  up[0].style.display = "none"
  down[0].style.display = "block"
  dropDown[0].style.display = "none";
})

down[1].addEventListener("click", function() {
  down[1].style.display = "none"
  up[1].style.display = "block"
  dropDown[1].style.display = "flex";
})
up[1].addEventListener("click", function() {
  up[1].style.display = "none"
  down[1].style.display = "block"
  dropDown[1].style.display = "none";
})

down[2].addEventListener("click", function() {
  down[2].style.display = "none"
  up[2].style.display = "block"
  dropDown[2].style.display = "flex";
})
up[2].addEventListener("click", function() {
  up[2].style.display = "none"
  down[2].style.display = "block"
  dropDown[2].style.display = "none";
})

down[3].addEventListener("click", function() {
  down[3].style.display = "none"
  up[3].style.display = "block"
  dropDown[3].style.display = "flex";
})
up[3].addEventListener("click", function() {
  up[3].style.display = "none"
  down[3].style.display = "block"
  dropDown[3].style.display = "none";
})

down[4].addEventListener("click", function() {
  down[4].style.display = "none"
  up[4].style.display = "block"
  dropDown[4].style.display = "flex";
})
up[4].addEventListener("click", function() {
  up[4].style.display = "none"
  down[4].style.display = "block"
  dropDown[4].style.display = "none";
})

down[5].addEventListener("click", function() {
  down[5].style.display = "none"
  up[5].style.display = "block"
  dropDown[5].style.display = "flex";
})
up[5].addEventListener("click", function() {
  up[5].style.display = "none"
  down[5].style.display = "block"
  dropDown[5].style.display = "none";
})

open.addEventListener("click", function () {
  close.style.display = "block";
  open.style.display = "none"
  document.querySelector(".drops2").style.display = "flex"
})
close.addEventListener("click", function () {
  open.style.display = "block";
  close.style.display = "none"
  document.querySelector(".drops2").style.display = "none"
})