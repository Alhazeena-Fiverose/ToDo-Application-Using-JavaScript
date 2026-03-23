function todolist(){
    const input = document.getElementById("taskinput");
    const list = document.getElementById("task-list");


    if(input.value.trim() === ""){
        alert("Please Enter Your Todo");
    }

    const now = new Date();
    const timestamp = now.toLocaleString();
    console.log(now);
    console.log(timestamp);

    const listElement = document.createElement("li");
    listElement.innerText = `${input.value} - Added on ${timestamp}`;;


    list.appendChild(listElement);

    input.value = "";

}

