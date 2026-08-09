let div_box = document.querySelector(".container");
let parentBtn = document.querySelector("#parent-btn");
let count = 0
parentBtn.addEventListener("click",()=>{
    count++
    let child_box = document.createElement("div");
    let input = document.createElement("input");
    let childBtn = document.createElement("button");
    let removeChild_box = document.createElement("button");
    removeChild_box.innerText = "X";
    removeChild_box.id = "reb"
    childBtn.innerText = "Add Task";
    childBtn.id = "cbtn"
    input.type = "text";
    input.placeholder = "Enter Your Task"
    child_box.classList.add("box");
    child_box.innerText = `New box ${count}`;
    child_box.append(removeChild_box)
    child_box.append(input)
    child_box.append(childBtn)
    div_box.append(child_box)


    // Task Bar Code
    childBtn.addEventListener("click",()=>{
        let para = document.createElement("p");
        let rembtn = document.createElement("button");
        rembtn.innerText = "Remove"
        if(!input.value.trim()){
            alert("please enter your task")
            return
        }
        para.innerText = input.value;
        para.append(rembtn)
        child_box.append(para);
        input.value = "";


        // remove para 

        rembtn.addEventListener("click",()=>{
            para.remove()
        })
    })

    // Task bar remove

    removeChild_box.addEventListener("click",()=>{
        child_box.remove()
    })

})