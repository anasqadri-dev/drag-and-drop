let lists = document.getElementsByClassName("list");
let rightBox = document.getElementById("right");
let leftBox = document.getElementById("left");

for(let list of lists){
    list.addEventListener("dragstart", function(e){
        let selected = e.target;
        selected.classList.add("dragging");
    });

    list.addEventListener("dragend", function(e){
        e.target.classList.remove("dragging");
    });
}

rightBox.addEventListener("dragover", function(e){
    e.preventDefault();
    rightBox.classList.add("dragover");
});

rightBox.addEventListener("dragleave", function(e){
    rightBox.classList.remove("dragover");
});

rightBox.addEventListener("drop", function(e){
    e.preventDefault();
    rightBox.classList.remove("dragover");
    let selected = document.querySelector(".dragging");
    if(selected){
        rightBox.appendChild(selected);
        selected.classList.remove("dragging");
    }
});

leftBox.addEventListener("dragover", function(e){
    e.preventDefault();
    leftBox.classList.add("dragover");
});

leftBox.addEventListener("dragleave", function(e){
    leftBox.classList.remove("dragover");
});

leftBox.addEventListener("drop", function(e){
    e.preventDefault();
    leftBox.classList.remove("dragover");
    let selected = document.querySelector(".dragging");
    if(selected){
        leftBox.appendChild(selected);
        selected.classList.remove("dragging");
    }
});