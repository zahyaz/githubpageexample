let p_tag = document.getElementById("myparagraph");

let boxes = document.getElementsByClassName("box");


//[fristdivobj,seconddivtag,thirddivtag]


for (let index =0;index<boxes.length;index ++){

    boxes[index].style.color = "green";
}

p_tag.textContent = "I just changed the text to this!!!!";
p_tag.style.color = "blue";


