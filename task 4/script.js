document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  if(name === "" || email === ""){
    alert("Please fill in all fields!");
    return;
  }
  alert("Thank you for contacting me, " + name + "!");
});

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let list = document.createElement("ul");
document.body.appendChild(list);

function showTasks(){
  list.innerHTML = "";
  tasks.forEach((t,i)=>{
    let li = document.createElement("li");
    li.textContent = t;
    li.onclick = ()=>{ tasks.splice(i,1); saveTasks(); };
    list.appendChild(li);
  });
}

function saveTasks(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
  showTasks();
}

let input = document.createElement("input");
let btn = document.createElement("button");
btn.textContent = "Add Task";
btn.onclick = ()=>{
  if(input.value){
    tasks.push(input.value);
    input.value = "";
    saveTasks();
  }
};
document.body.appendChild(input);
document.body.appendChild(btn);
showTasks();

let products = [
  {name:"Pen", price:20, rating:4},
  {name:"Book", price:80, rating:5},
  {name:"Pencil", price:10, rating:3}
];

let prodDiv = document.createElement("div");
document.body.appendChild(prodDiv);

function showProducts(list){
  prodDiv.innerHTML = "";
  list.forEach(p=>{
    prodDiv.innerHTML += `<p>${p.name} - ₹${p.price} ⭐${p.rating}</p>`;
  });
}

function filter(type){
  if(type==="cheap") showProducts(products.filter(p=>p.price<50));
  else if(type==="expensive") showProducts(products.filter(p=>p.price>=50));
  else showProducts(products);
}

function sortByRating(){
  showProducts([...products].sort((a,b)=>b.rating - a.rating));
}

let filterBtns = `
  <button onclick="filter('all')">All</button>
  <button onclick="filter('cheap')">Price < 50</button>
  <button onclick="filter('expensive')">Price ≥ 50</button>
  <button onclick="sortByRating()">Sort by Rating</button>
`;

document.body.insertAdjacentHTML("beforeend", filterBtns);
showProducts(products);
