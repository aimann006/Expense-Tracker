const balanceBox=document.querySelector(".balanceBox");
const incomeBox=document.querySelector(".incomeBox");
const expenseBox=document.querySelector(".expenseBox");
const addTransaction=document.querySelector("#addTransactionBtn");
const transactionList=document.querySelector(".transactionList");
const category=document.querySelector("#category");
const description=document.querySelector("#description");
const amount=document.querySelector("#amount");
const date=document.querySelector("#date");


const startingBalance=50000;
const startingIncome=100000

let balance=startingBalance;
let income=startingIncome;
let expense=0;

const transactions = JSON.parse(localStorage.getItem("transactions")
) || [];
function update(){
    
    
    
        let categoryVal=category.value;
        let descriptionVal=description.value;
        let amountVal= Number (amount.value);
        let dateVal=date.value;

        
        if(amountVal <=0 || amount.value ==="" ||Number.isNaN(amountVal) ){
            alert("Please enter a valid amount!");
            return false;
        }
        if(categoryVal !=="Salary" && amountVal > balance){
            alert("Insuffient Balance!");
            return false;
        }
        if(categoryVal ==="Salary"){
        income=income+amountVal;
        balance = balance + amountVal;
        
    }
    
   
    else{
        expense=expense+amountVal;
        balance = balance-amountVal;
    }
    
    
    balanceBox.innerHTML = "Balance<br>Rs " + balance;
balanceBox.style.textAlign="center";
incomeBox.innerHTML = "Income<br>Rs " + income;
incomeBox.style.textAlign="center";
expenseBox.innerHTML = "Expense<br>Rs " + expense;
expenseBox.style.textAlign="center";

    console.log(categoryVal);
    console.log(descriptionVal);
    console.log(amountVal);
    console.log(dateVal);
    console.log(expense);

    return true;

    
}

function calculateTotals(){
    balance=startingBalance;
    income=startingIncome;
    expense=0;
    transactions.forEach(function(item){
        if(item.category === "Salary"){
            income += item.amount;
            balance += item.amount;

        }
        else{
            expense += item.amount;
            balance -= item.amount;
        }
    })
}

balanceBox.innerHTML = "Balance<br>Rs " + balance;
balanceBox.style.textAlign="center";
incomeBox.innerHTML = "Income<br>Rs " + income;
incomeBox.style.textAlign="center";
expenseBox.innerHTML = "Expense<br>Rs " + expense;
expenseBox.style.textAlign="center";


function displayTransaction(newTransaction){

const row = document.createElement("div");
row.classList.add("transactionRow");

    row.innerHTML =`
    <div>
        <strong> ${newTransaction.category}</strong>
        <p>${newTransaction.description}</p>
    </div>

    <div class="transactionDetails">
    <strong>
    ${newTransaction.category.toLowerCase() === "salary" ? "+" : "-"}
    Rs ${newTransaction.amount}
    </strong>
    <p>${newTransaction.date}</p>
    </div>
`;

    transactionList.appendChild(row);

    const del=document.createElement("button");
    del.classList.add("delBtn");
    del.innerHTML='<i class="fa-solid fa-trash"></i>';
    row.appendChild(del);

    del.addEventListener("click", function() {

    const index = transactions.indexOf(newTransaction);

    transactions.splice(index, 1);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    calculateTotals();

    balanceBox.innerHTML = "Balance<br>Rs " + balance;
    incomeBox.innerHTML = "Income<br>Rs " + income;
    expenseBox.innerHTML = "Expense<br>Rs " + expense;

    row.remove();

});
    
    const edit =document.createElement("button");
    edit.classList.add("editBtn");
    edit.innerHTML='<i class="fa-solid fa-pen"></i>';
    row.appendChild(edit);
    

    
edit.addEventListener("click", function () {
    const choice = prompt(
        "What do you want to edit?\n" +
        "1. Description\n" +
        "2. Amount\n" +
        "3. Category\n" +
        "4. Date"
    );

    if (choice === null) return;

    if (choice === "1") {
        const newDescription = prompt(
            "Enter new description:",
            newTransaction.description
        );

        if (newDescription === null || newDescription.trim() === "") {
            alert("Description cannot be empty!");
            return;
        }

        newTransaction.description = newDescription.trim();
    }

    else if (choice === "2") {
        const amountInput = prompt(
            "Enter new amount:",
            newTransaction.amount
        );

        if (amountInput === null || amountInput.trim() === "") return;

        const newAmount = Number(amountInput);

        if (!Number.isFinite(newAmount) || newAmount <= 0) {
            alert("Please enter a valid amount!");
            return;
        }

        newTransaction.amount = newAmount;
    }

    else if (choice === "3") {
        const newCategory = prompt(
            "Enter Salary or Expense:",
            newTransaction.category
        );

        if (newCategory === null) return;

        if (
            newCategory.trim().toLowerCase() !== "salary" &&
            newCategory.trim().toLowerCase() !== "expense"
        ) {
            alert("Please enter Salary or Expense!");
            return;
        }

        newTransaction.category =
            newCategory.trim().toLowerCase() === "salary"
                ? "Salary"
                : "Expense";
    }

    else if (choice === "4") {
        const newDate = prompt(
            "Enter new date (YYYY-MM-DD):",
            newTransaction.date
        );

        if (newDate === null || newDate.trim() === "") return;

        newTransaction.date = newDate.trim();
    }

    else {
        alert("Please choose a number from 1 to 4!");
        return;
    }

    localStorage.setItem("transactions", JSON.stringify(transactions));

    calculateTotals();

    balanceBox.innerHTML = "Balance<br>Rs " + balance;
    incomeBox.innerHTML = "Income<br>Rs " + income;
    expenseBox.innerHTML = "Expense<br>Rs " + expense;

    transactionList.innerHTML = "";

    transactions.forEach(function (item) {
        displayTransaction(item);
    });
});

    }
addTransaction.addEventListener("click", function() {
    if (update() === false) {
        return;
    }

    const newTransaction = {
        description: description.value,
        category: category.value,
        amount: Number(amount.value),
        date: date.value
    };

    transactions.push(newTransaction);
    localStorage.setItem("transactions",JSON.stringify(transactions));


    
    
   
description.value="";
amount.value="";
category.value="";
date.value="";
displayTransaction(newTransaction);

});
calculateTotals();

balanceBox.innerHTML = "Balance<br>Rs " + balance;
incomeBox.innerHTML = "Income<br>Rs " + income;
expenseBox.innerHTML = "Expense<br>Rs " + expense;
transactions.forEach(function(item) {
    displayTransaction(item);
});







