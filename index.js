let result = document.querySelector('#result')

let buttons = document.querySelectorAll('.num')
let egal = document.querySelector('.egal')

function val(btn) {
    result.value += btn.value
}

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        result.value += btn.textContent
    })

})

egal.addEventListener('click', ()=> {
    result.value = eval(result.value)
})