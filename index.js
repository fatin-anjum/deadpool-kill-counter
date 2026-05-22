let savedEl = document.getElementById("save-el")
let CountEl= document.getElementById("counter")

let count=0

function increament() {
    count += 1
    CountEl.innerText=count
}

function save(){
    let countDash = count + " - "
    savedEl.textContent += countDash
    count = 0
    CountEl.innerText=count
}