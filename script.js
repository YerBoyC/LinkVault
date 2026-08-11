
let myLeads = []
const inputEl = document.getElementById('input-el')
const inputBtn = document.getElementById('input-btn')
const unorderedListEl = document.getElementById('ul-el')

inputBtn.addEventListener('click', function(){
    const inputValue = inputEl.value
    console.log('button clicked')

    if (inputValue.trim() !== '') {
        myLeads.push(inputValue) // add to END of array
        console.log(myLeads)
        inputEl.value = ''
        renderLeads()
    }

})

function renderLeads(){
    let listItems = ''
    for (i = 0; i < myLeads.length; i++) {
       // listItems += '<li><a target="_blank" href=' + myLeads[i] + '">'+ myLeads[i] + '</a></li>'
        listItems += `
            <li>
                <a target'_blank' href='${myLeads[i]}'>
                    ${myLeads[i]}
                </a>
            </li>`
    }
    unorderedListEl.innerHTML = listItems
}

