
// this is just a variable that I will use instead of the entire link
const ServerName = "https://106api-b0bnggbsgnezbzcz.westus3-01.azurewebsites.net/api/tasks";

function saveTask()
{
    // 1. get values from the DOM
    const title = $("#txtTitle").val();
    const description = $("#txtDescription").val();
    const color = $("#selColor").val();
    const date = $("#selDate").val();
    const status = $("#selStatus").val();
    const budget = $("#numBudget").val();

    //2. create an object using our class
    const taskToSave = new Task(title,description,color,date,status,budget);

    //3. send to the server
    $.ajax({
        type: "POST", // HTTP Verb: CREATE
        url: ServerName, 
        // here is the difference
        data: JSON.stringify(taskToSave),
        contentType:"application/json", // xml could be the legacy version
        //
        success: function(created){
            console.log(created);
            displayTask(created);
            
        },
        error: function(notcreated){
            console.log(notcreated);
        }
    })
}


function updateTask(){
    $.ajax(
        {
            type:"PUT", //HTTP Verb: Update
            url:"https://106api-b0bnggbsgnezbzcz.westus3-01.azurewebsites.net/api/tasks/1",
            data: JSON.stringify({
                title:"hello Adrian",
                budget: 999999999,
            }),
            contentType: "application/json",
            success: function(updated){
                console.log(updated);
            },
            error: function(notUpdated){
                console.log(notUpdated);
            }
        }
    )
}

function loadTask()
{
    $.ajax({
        type: "GET", //HTTP VERB: READ
        url: ServerName, //DESTINATION
        dataType:"json",
        success: function(data){
            console.log(data);
            //load all the messages into the server
            //find solution
            //for loop
            for(let i=0; i<data.length; i++)
            {
                displayTask(data[i]);
            }
    
        },
        error: function(fail)
        {
            console.log(fail);
        }
    })
}

function displayTask(task){
    let syntax = `
    <div class="task" id="${task.id}" style="border-color:${task.color}">
      <div class="info">
        <h4>${task.title}</h4>
        <p>${task.desc}</p>
      </div>
      <label class="status">${task.status}</label>
      <div class="date-budget">
        <label>Due: ${task.date}</label>
        <label>Budget: $${task.budget}</label>
      </div>
      <button class="btn-delete"> Delete </button>
    </div>`;
    // inject the new HTML into the list
    $(".list").append(syntax);
}

function deleteTask(){
    // 1. Context. We use "this" to know the specific button that was clicked.
    let btn = $(this);

    // 2. Find the parent container (i.e. div, section, etc.)
    let taskElement = btn.parents(".task");

    // 3. Extraction: Get the id provided by the server. 
    let id=taskElement.attr("id")
    console.log(id);
    // 4. Server Communication
    $.ajax({
        type:"DELETE",
        url:ServerName + "/" + id,
        success: function(){
            // Success
            taskElement.fadeOut(500, function(){
                $(this).remove(); // remove the element from the DOM
            })
        },
        error: function(fails){
            console.log(fails)
        }
    })
}

function init() {
    console.log("Hello from the init!");
    $("#btnSave").click(saveTask);
    //this is the hook that launches the loadtask function
    //$(".btn-delete").click();
    $(".list").on("click",".btn-delete", deleteTask);
    loadTask();

}

//Force that the html and css get resolved before that execute the logic
window.onload=init; 

