
const btn = document.querySelector("button");
const input = document.querySelector("input");
const list = document.querySelector(".list");
const editbutton = document.querySelector("#editbutton");
let arr = JSON.parse(localStorage.getItem("data")) || [];
let glopalIndex;

function additem(){
     let value = input.value.trim(); 
     
  if (value === "") {
    alert("enter a string or number");
    return;
  }
  arr.push(input.value);
  localStorage.setItem("data", JSON.stringify(arr));
  input.value = "";
  displayData();
}

function displayData(){
  list.innerHTML = "";
  arr.forEach((el, index) => {
    list.innerHTML += `
      <h1 data="${index}">
        ${el} 
        <button onclick="deleteItem(${index})">Delete</button>
        <button onclick="editItem(${index})">Edit</button>
      </h1>`;
  });
}

function deleteItem(index){
  arr.splice(index,1);
  localStorage.setItem("data", JSON.stringify(arr));
  displayData();
}

function editItem(index){
  input.value = arr[index];
  btn.innerText="EDIT";
  btn.style.display = "none";
  editbutton.style.display = "inline-block";
  glopalIndex = index;
}

function editData(){
let i=(arr[glopalIndex]=input.value);
  localStorage.setItem("data",JSON.stringify(arr));
displayData();
}

displayData();
localStorage.setItem("name","hamada");

