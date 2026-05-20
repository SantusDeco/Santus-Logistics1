//moving vehicle
const div1 = document.getElementById("myDIV");

function myFunction() {
  div1.style.animation = "mymove 6s 100000";
}

div1.addEventListener("animationstart", myStartFunction);
div1.addEventListener("animationiteration", myRepeatFunction);
div1.addEventListener("animationend", myEndFunction);

function myStartFunction() {
  this.innerHTML = "The animation has started";
  this.style.backgroundColor = "none";
}
function myRepeatFunction() {
  this.innerHTML = "The animation was played again";
  this.style.backgroundColor = "none";
}
function myEndFunction() {
  this.innerHTML = "The animation has completed";
  this.style.backgroundColor = "none";
}


// taking user back to the top.
function toTop(){
    window.scrollTo({top: 0, behavior: 'smooth'});
};

//box counter
let valueDisplays = document.querySelectorAll(".sub");
let interval = 5000;

valueDisplays.forEach((valueDisplay) => {
    let startValue = 0;
    let endValue = parseInt(valueDisplay.dataset.value);

    console.log(valueDisplay.dataset)

    let duration = Math.floor(interval / endValue);
    let counter = setInterval(function(){
        startValue += 1;
        valueDisplay.textContent = startValue;
        if(startValue == endValue){
            clearInterval(counter);
        }
    }, duration);
});