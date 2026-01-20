let input = document.getElementById("input-box")
let Btn = document.getElementById("btn")
let list = document.getElementById("list-container")

Btn.addEventListener("click",addTask)


// add task in li
function addTask(){
    if(input.value === ''){
        alert("Please enter a task!")
        return
    }
    else{
        let li = document.createElement('li')
        li.innerText = input.value

        let span = document.createElement('span')
        span.innerHTML = "\u00d7"

        li.appendChild(span)
        list.appendChild(li)
        input.value = ""
        saveData()
    }

}

input.focus();

// for keyboard use
input.addEventListener("keypress",function(e){
    if(e.key === "Enter"){
        addTask()
    }
})
//check or delete task
list.addEventListener("click",function(event){
    if(event.target.tagName === "LI"){
        event.target.classList.toggle("checked")
        saveData()
    }

    else if(event.target.tagName === "SPAN"){
        event.target.parentElement.remove()
        saveData()
    }

})

//to save data
function saveData(){
    localStorage.setItem("data",list.innerHTML)
}
//to show data
function showData(){
    list.innerHTML = localStorage.getItem("data")
}
showData()