let number = 0;
function increase() {
    number++;
    document.getElementById("count").textContent = number;
}
function decrease() {
    number--;
    document.getElementById("count").textContent = number;
}
function reset() {
    number = 0;
    document.getElementById("count").textContent = number;
}