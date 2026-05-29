const balance = document.getElementById('balance');

const income = document.getElementById('income');

const expense = document.getElementById('expense');

const form = document.getElementById('form');

const text = document.getElementById('text');

const amount = document.getElementById('amount');

const incBtn = document.getElementById('incBtn');

const expBtn = document.getElementById('expBtn');

const list = document.getElementById('list');

const emptyMsg = document.getElementById('empty-msg');



let transactions = JSON.parse(localStorage.getItem("transactions")) || [];


let selectedType = "expense";



incBtn.addEventListener("click", () => {

    selectedType = "income";

});


expBtn.addEventListener("click", () => {

    selectedType = "expense";

});



form.addEventListener("submit", addTransaction);



function addTransaction(e) {

    e.preventDefault();

    const desc = text.value;

    const amt = parseFloat(amount.value);


    if(desc === "" || isNaN(amt)) {

        alert("Please enter description and amount");

        return;
    }


    const transaction = {

        id: Date.now(),

        text: desc,

        amount: selectedType === "expense" ? -amt : amt
    };


    transactions.push(transaction);


    saveTransaction();

    updateUI();


    text.value = "";

    amount.value = "";
}



function saveTransaction() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}



function deleteTransaction(id) {

    transactions = transactions.filter(
        t => t.id !== id
    );

    saveTransaction();

    updateUI();
}



function updateUI() {

    list.innerHTML = "";


    let total = 0;

    let incomeTotal = 0;

    let expenseTotal = 0;



    if(transactions.length === 0) {

        emptyMsg.style.display = "block";

    }

    else {

        emptyMsg.style.display = "none";

    }



    transactions.forEach(t => {

        const li = document.createElement("li");


        if(t.amount < 0) {

            li.innerHTML = `
                ${t.text} - Rs ${Math.abs(t.amount)}
                <button onclick="deleteTransaction(${t.id})">
                X
                </button>
            `;
        }

        else {

            li.innerHTML = `
                ${t.text} + Rs ${t.amount}
                <button onclick="deleteTransaction(${t.id})">
                X
                </button>
            `;
        }


        list.appendChild(li);



        total += t.amount;


        if(t.amount > 0) {

            incomeTotal += t.amount;

        }

        else {

            expenseTotal += Math.abs(t.amount);

        }

    });



    balance.value =
    "Balance Rs " + total.toFixed(2);


    income.value =
    "Total Income Rs " + incomeTotal.toFixed(2);


    expense.value =
    "Total Expenses Rs " + expenseTotal.toFixed(2);

}



updateUI();