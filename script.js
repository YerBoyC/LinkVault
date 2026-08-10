
let myLeads = []
const inputEl = document.getElementById('input-el')
const inputBtn = document.getElementById('input-btn')

inputBtn.addEventListener('click', function(){
    const inputValue = inputEl.value
    console.log('button clicked')
    
    if (inputValue.trim() !== '') {
        myLeads.push(inputValue) // add to END of array
        console.log(myLeads)
        inputEl.value = ''
    }

})


