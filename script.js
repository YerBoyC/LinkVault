// Store the list of saved links in memory
let myLeads = []

// Get references to the input, buttons, and list container
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const unorderedListEl = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")
const tabBtn = document.getElementById("tab-btn")

// Load any previously saved links from browser local storage
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))

// If saved links exist, use them and render them on the page
if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    render(myLeads)
}

// Placeholder tab data for future functionality
const tabs = [
    { url: "add url here in JS file" }
]

// Save the current tab URL when the button is clicked. NOT IN BROWSER
tabBtn.addEventListener("click", function () {
    console.log(tabs[0].url)
})

// Render the saved links into the list on the popup
function render(leads) {
    let listItems = ""

    for (let i = 0; i < leads.length; i++) {
        listItems += `
            <li>
                <a target='_blank' href='${leads[i]}'>
                    ${leads[i]}
                </a>
            </li>
        `
    }

    unorderedListEl.innerHTML = listItems
}

// Clear all saved links when the delete button is double-clicked
deleteBtn.addEventListener("dblclick", function () {
    localStorage.clear()
    myLeads = []
    render(myLeads)
})

// Save a new input value whenever the save button is clicked
inputBtn.addEventListener("click", function () {
    myLeads.push(inputEl.value)
    inputEl.value = ""
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads)
})