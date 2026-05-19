const addbtn = document.querySelector("#addBtn") as HTMLButtonElement;
const expinp = document.querySelector("#expenseName") as HTMLInputElement;
const amtinp = document.querySelector("#expenseAmount") as HTMLInputElement;
const taskList = document.querySelector("#expenseList") as HTMLUListElement;

const totalAmt = document.querySelector("#totalAmount");

if (!totalAmt) {
  throw new Error("Total amount element not found");
}

// GLOBAL ARRAY
let arr:number[] = [];

addbtn.addEventListener("click", (): void => {

  const expval:string = expinp.value;
  const amtval:number = Number(amtinp.value);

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
  let result:number = arr.reduce((acc, curr) => {
    return acc + curr;
  }, 0);

  totalAmt.textContent = result.toString();

  // DELETE LOGIC
  delbtn.addEventListener("click", (): void => {

    taskItems.remove();

    arr = arr.filter((amount:number):boolean => {
      return amount !== amtval;
    });

    let updatedResult:number = arr.reduce((acc, curr) => {
      return acc + curr;
    }, 0);

    totalAmt.textContent = updatedResult.toString();
  });
});