var buttonn = document.querySelector(".show-cat");
console.log(buttonn.outerHTML);

var cat = document.querySelector(".cat");
console.log(cat.outerHTML);

buttonn.addEventListener("click", function (){
cat.classList.add("show");
})