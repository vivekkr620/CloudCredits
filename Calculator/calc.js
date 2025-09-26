// access 0

let inputBox = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = ''

// loop on buttons
buttons.forEach(element => {
    element.addEventListener('click', (b) => {
        if(b.target.innerText == '=') {
            string = String(eval(string))
            inputBox.value = string;
        } 
        else if (b.target.innerText == 'AC') {
            string = ''
            inputBox.value = string;
        }
        // Last element del like 78 - 8 will be delete
        else if(b.target.innerText == 'DEL') {
            string = string.substring(0, string.length-1);
            inputBox.value = string
        }
        else if (b.target.id == 'plusMinus') {
            string = String(-eval(string))  //jo v value plus hogi wo minus me ho jayegi and vice-versa
            inputBox.value = string;
        }
        else {
            string += b.target.innerText
            inputBox.value = string
        }
    });
});