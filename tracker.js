const addbtn = document.querySelector("#addBtn");
const expinp = document.querySelector("#expenseName");
const amtinp = document.querySelector("#expenseAmount");
const taskList = document.querySelector("#expenseList");
const totalAmt = document.querySelector("#totalAmount");
if (!totalAmt) {
    throw new Error("Total amount element not found");
}
// GLOBAL ARRAY
let arr = [];
addbtn.addEventListener("click", () => {
    const expval = expinp.value;
    const amtval = Number(amtinp.value);
    // EDGE CASE
    if (expval === "" || amtval === 0) {
        return;
    }
    // CREATE LI
    const taskItems = document.createElement("li");
    taskItems.setAttribute("class", "expense-item");
    taskItems.textContent =
        `Expense Name: ${expval}, Amount: ${amtval}`;
    // DELETE BUTTON
    const delbtn = document.createElement("button");
    delbtn.textContent = "Delete";
    delbtn.setAttribute("class", "deleteBtn");
    taskItems.append(delbtn);
    taskList.append(taskItems);
    // CLEAR INPUTS
    expinp.value = "";
    amtinp.value = "";
    // PUSH INTO ARRAY
    arr.push(amtval);
    // CALCULATE TOTAL
    let result = arr.reduce((acc, curr) => {
        return acc + curr;
    }, 0);
    totalAmt.textContent = result.toString();
    // DELETE LOGIC
    delbtn.addEventListener("click", () => {
        taskItems.remove();
        arr = arr.filter((amount) => {
            return amount !== amtval;
        });
        let updatedResult = arr.reduce((acc, curr) => {
            return acc + curr;
        }, 0);
        totalAmt.textContent = updatedResult.toString();
    });
});
export {};
//# sourceMappingURL=tracker.js.map