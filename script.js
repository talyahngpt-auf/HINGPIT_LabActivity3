// FUNCTION: Renumber tasks after add/delete
function updateNumbers() {
    $("#task-table tbody tr").each(function(index) {
        $(this).find("td:first").text(index + 1);
    });
}

// ADD TASK
$("#add-task-btn").click(function() {
    let name = $("#task-name").val().trim();
    let desc = $("#task-desc").val().trim();

    // VALIDATION
    if (name === "" || desc === "") {
        alert("Please fill out BOTH Task Name and Task Description.");
        return;
    }

    let row = `
        <tr>
            <td></td>
            <td>${name}</td>
            <td>${desc}</td>
            <td><button class="delete-btn">Delete</button></td>
        </tr>
    `;

    $("#task-table tbody").append(row);

    updateNumbers();

    $("#task-name").val("");
    $("#task-desc").val("");
});

$("#task-table").on("click", ".delete-btn", function() {

    if (confirm("Are you sure you want to delete this task?")) {
        $(this).closest("tr").remove();
        updateNumbers();
    }

});

