let array = [];
let showdata = document.getElementById("data");

function showlist(){
    showdata.innerHTML = "";
    for(let i = 0; i < array.length; i++){
        showdata.innerHTML += `
        <div class="list">
            <p>${array[i].fname}</p>
            <p>${array[i].lname}</p>
            <button onclick="remove(${i})">delete</button>
            <button onclick="edit(${i})">edit</button>
        </div>
        `;
    }
}

function add(){
    let finput = document.getElementById("fname").value;
    let linput = document.getElementById("lname").value;

    let obj1 = { fname: finput , lname : linput };
    array.push(obj1);

    console.log(array);
    showlist();
}

function remove(i){
    console.log("remove " + i);
    array = array.filter((value, index) => i != index);
    console.log(array);
    showlist();
}

function edit(i){
    console.log("edit " + i);

    let newFname = prompt("Enter new First Name", array[i].fname);
    let newLname = prompt("Enter new Last Name", array[i].lname);

    array[i].fname = newFname;
    array[i].lname = newLname;

    console.log(array);
    showlist();
}

