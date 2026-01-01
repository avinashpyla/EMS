let body = document.body

//form
let form = document.getElementById("form")
let inp = document.querySelector("input")


//form inputs
let eid = document.getElementById("eid")
let ename = document.getElementById("ename")
let erole = document.getElementById("erole")
let edept = document.getElementById("edept")
let esal = document.getElementById("esal")
//form butto
let enter = document.getElementById("enter")


//h2

//table
let table = document.querySelector("table")
table.style.display = "none";

let c=0;
//create and add data
enter.addEventListener("click", (e)=>{
    e.preventDefault();
    if(eid.value==""||ename.value==""||erole.value==""||edept.value==""||esal.value==""){
        alert("you must enter all the fields")
    }

    else{

        let trow  = document.createElement("tr")
        let inputs = [eid, ename, erole, edept, esal]

        for(let ip of inputs){
            table.style.display="block";
            let td = document.createElement("td");
            td.textContent = ip.value;
            trow.appendChild(td);
        }
        let tb = document.createElement("td");
        let del = document.createElement("button");
        let update = document.createElement("button");
        del.textContent = "delete";
        update.textContent = "update";

        del.style.backgroundColor="#ef4444";
        update.style.backgroundColor="#22c55e";

        tb.appendChild(update);
        tb.appendChild(del);
        trow.appendChild(tb);
        table.appendChild(trow);
        saveToLocalStorage();

        eid.value="";
        ename.value="";
        erole.value="";
        edept.value="";
        esal.value="";

        //delete row
        del.addEventListener("click",()=>{
         if (confirm("Are you sure you want to delete this employee?")) {
                trow.remove();
                c--;
                saveToLocalStorage();

            }
        })

        //update row
        update.addEventListener("click", () => {

            if(update.textContent=="update"){
                let cells = trow.querySelectorAll("td");

            eid.value   = cells[0].textContent;
            ename.value = cells[1].textContent;
            erole.value = cells[2].textContent;
            edept.value = cells[3].textContent;
            esal.value  = cells[4].textContent;
            

            update.textContent="save";
            update.style.backgroundColor="#22c55e";
            enter.style.display="none";
            }
            else if(update.textContent=="save" && (eid.value!=""||ename.value!=""||erole.value!=""||edept.value!=""||esal.value!="")){
                let cells = trow.querySelectorAll("td");

                cells[0].textContent = eid.value;
                cells[1].textContent = ename.value;
                cells[2].textContent = erole.value;
                cells[3].textContent = edept.value;
                cells[4].textContent = esal.value;
                saveToLocalStorage();

                update.style.backgroundColor="#22c55e";
                update.textContent="update";
                enter.style.display="block";

                eid.value="";
                ename.value="";
                erole.value="";
                edept.value="";
                esal.value="";
            }
            else{
                alert("you must enter all fields");
            }
        });
            

        if(c%2==0){
            trow.style.backgroundColor="yellow";
            c++;
        }
        else{
            trow.style.backgroundColor="lightskyblue";
            c++;
        }
    }
})

// let clear = document.getElementById("clear")
// if(eid.value!=""||ename.value!=""||erole.value!=""||edept.value!=""||esal.value!=""){
//     clear.style.display="block"
// }
// else{
//     clear.style.display="none"
//     form.appendChild(clear)
// }



//clear Data

function clearData(){
    if(eid.value!=""||ename.value!=""||erole.value!=""||edept.value!=""||esal.value!=""){
        eid.value="";
        ename.value="";
        erole.value="";
        edept.value="";
        esal.value="";
    }
    else{
        alert("no data in the fields. Fields are already empty");
        
    }
}



//save to local storage
function saveToLocalStorage() {
    let rows = table.querySelectorAll("tr");
    let employees = [];

    rows.forEach((row, index) => {
        if (index === 0) return; // skip header row if any

        let cells = row.querySelectorAll("td");

        employees.push({
            id: cells[0].textContent,
            name: cells[1].textContent,
            role: cells[2].textContent,
            dept: cells[3].textContent,
            sal: cells[4].textContent
        });
    });

    localStorage.setItem("employees", JSON.stringify(employees));
}


//read data
window.onload = () => {
    let data = JSON.parse(localStorage.getItem("employees")) || [];

    if (data.length > 0) {
        table.style.display = "block";
    }

    data.forEach(emp => {
        let trow = document.createElement("tr");

        let values = [emp.id, emp.name, emp.role, emp.dept, emp.sal];

        values.forEach(val => {
            let td = document.createElement("td");
            td.textContent = val;
            trow.appendChild(td);
        });

        let tb = document.createElement("td");
        let del = document.createElement("button");
        let update = document.createElement("button");

        del.textContent = "delete";
        update.textContent = "update";

        update.style.backgroundColor="#22c55e";
        del.style.backgroundColor="#ef4444";

        tb.appendChild(update);
        tb.appendChild(del);
        trow.appendChild(tb);
        table.appendChild(trow);

        // delete
        del.addEventListener("click", () => {
            if (confirm("Are you sure you want to delete this employee?")) {
                trow.remove();
                saveToLocalStorage();
            }
        });

        // update
        update.addEventListener("click", () => {
            let cells = trow.querySelectorAll("td");

            if (update.textContent === "update") {
                eid.value = cells[0].textContent;
                ename.value = cells[1].textContent;
                erole.value = cells[2].textContent;
                edept.value = cells[3].textContent;
                esal.value = cells[4].textContent;

                update.textContent = "save";
                enter.style.display = "none";
            } else if(update.textContent=="save" && (eid.value!=""||ename.value!=""||erole.value!=""||edept.value!=""||esal.value!="")) {
                cells[0].textContent = eid.value;
                cells[1].textContent = ename.value;
                cells[2].textContent = erole.value;
                cells[3].textContent = edept.value;
                cells[4].textContent = esal.value;

                update.textContent = "update";
                enter.style.display = "block";
                saveToLocalStorage();

                eid.value = "";
                ename.value = "";
                erole.value = "";
                edept.value = "";
                esal.value = "";
            }
            else{
                alert("you must enter all fields");
            }
        });
    });
};















