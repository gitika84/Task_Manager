
const btn = document.querySelector(".add_button")
const input = document.querySelector(".input_box")
const ul = document.querySelector(".ul_class")
const emptyLi = document.querySelector(".empty_li")

document.querySelector(".add_button").addEventListener('click' , () => {
    if(input.value == ""){
        alert("Enter the Task")
    }else{

    emptyLi.remove()

    const newDiv = document.createElement("div")
    const deleteBtn = document.createElement("button")
    const checkBox = document.createElement("input")
    const inputBox = document.createElement("input")
    const editBtn = document.createElement("button")
    const saveBtn = document.createElement("button")

    newDiv.classList.add("newDiv")
    deleteBtn.classList.add("deleteBtn")
    checkBox.classList.add("checkBox")
    inputBox.classList.add("inputBox")
    editBtn.classList.add("edit")
    saveBtn.classList.add("save")

    checkBox.setAttribute("type" , "checkBox")
    deleteBtn.innerText = "Delete"
    editBtn.innerText = "Edit"
    saveBtn.innerText = "Save"

    inputBox.value = input.value
    inputBox.disabled = true
    
    newDiv.appendChild(checkBox)
    newDiv.appendChild(inputBox)
    newDiv.appendChild(editBtn)
    newDiv.appendChild(saveBtn)
    newDiv.appendChild(deleteBtn)
    ul.appendChild(newDiv)

    checkBox.addEventListener('change' , () => {
        if(checkBox.checked){
            inputBox.style.textDecoration =  "line-through"        
            editBtn.disabled = true
            saveBtn.disabled = true
        }else{
            inputBox.style.textDecoration =  "none"
            editBtn.disabled = false
            saveBtn.disabled = false
        }
    })

    editBtn.addEventListener('click' , () => {
        inputBox.disabled = false
    })
    
    saveBtn.addEventListener('click', () => {
        inputBox.disabled = true
        if(inputBox.value == "" ){
            alert("Enter the Task")
            inputBox.disabled = false
        }
    })

    deleteBtn.addEventListener('click' , () => {
        newDiv.remove()
    })


    let tasks = JSON.parse(localStorage.getItem("tasks")) || []
    tasks.push(inputBox.value)
    localStorage.setItem("tasks", JSON.stringify(tasks))

    input.value = ""
    }
})

function loadtasks(){
    ul.innerHTML = ""

    let tasks = JSON.parse(localStorage.getItem("tasks")) || []

    tasks.forEach(tasktext => {
        const newDiv = document.createElement("div")
        const inputBox = document.createElement("input")

        inputBox.value = tasktext
        inputBox.disabled = true

        newDiv.appendChild(inputBox)
        ul.appendChild(newDiv)
                  
        const deleteBtn = document.createElement("button")
        const checkBox = document.createElement("input")
        const editBtn = document.createElement("button")
        const saveBtn = document.createElement("button")

        newDiv.classList.add("newDiv")
        deleteBtn.classList.add("deleteBtn")
        checkBox.classList.add("checkBox")
        inputBox.classList.add("inputBox")
        editBtn.classList.add("edit")
        saveBtn.classList.add("save")

        checkBox.setAttribute("type" , "checkBox")
        deleteBtn.innerText = "Delete"
        editBtn.innerText = "Edit"
        saveBtn.innerText = "Save"

        newDiv.appendChild(checkBox)
        newDiv.appendChild(inputBox)
        newDiv.appendChild(editBtn)
        newDiv.appendChild(saveBtn)
        newDiv.appendChild(deleteBtn)
        ul.appendChild(newDiv)


        checkBox.addEventListener('change' , () => {
        if(checkBox.checked){
            inputBox.style.textDecoration =  "line-through"
            editBtn.disabled = true
            saveBtn.disabled = true
        }else{
            inputBox.style.textDecoration =  "none"
            editBtn.disabled = false
            saveBtn.disabled = false
        }
        })

        editBtn.addEventListener('click' , () => {
            inputBox.disabled = false
        })
        
        saveBtn.addEventListener('click', () => {
            inputBox.disabled = true
            
            if(inputBox.value == "" ){
                alert("Enter the Task")
                inputBox.disabled = false
            }
        })

        deleteBtn.addEventListener('click' , () => {
            newDiv.remove()
            updateTasks()
        })

    })
}


function updateTasks() {
  const inputBoxes = document.querySelectorAll(".inputBox")
  const updatedTasks = []

  inputBoxes.forEach(box => {
    if (box.value.trim() !== "") {
      updatedTasks.push(box.value.trim())
    }
  })

  localStorage.setItem("tasks", JSON.stringify(updatedTasks))
}


window.addEventListener("load" , loadtasks)

