document.addEventListener("DOMContentLoaded", () =>  {
    // Grab the items of the addFunds
    const incomeCont = document.querySelector("#incomeCont");
    const addAmount = document.querySelector("#addAmount");
    const addDate = document.querySelector("#addDate");
    const addDetails = document.querySelector("#addDetails");
    const addCategory = document.querySelector("#no-pointers");
    const execute1 = document.querySelector("#execute1");

    // Grab the items of the sendFunds
    const expenseCont = document.querySelector("#expenseCont");
    const sendAmount = document.querySelector("#sendAmount");
    const sendDate = document.querySelector("#sendDate");
    const sendDetails = document.querySelector("#sendDetails");
    const sendCategory = document.querySelector("#no-pointers1");
    const execute2 = document.querySelector("#execute2");

    // Grab the 2 buttons
    const addFunds = document.querySelector("#addFunds");
    const sendFunds = document.querySelector("#sendFunds");

    // Grab the items from the search bar
    const searchBar = document.querySelector("#search-transactions");

    // Grab the items from the transaction cards
    const totalBalance = document.querySelector("#totalBalance");
    const totalDirection = document.querySelector("#totalDirection");
    const percentTotal = document.querySelector("#percentTotal");
    const incomeBalance = document.querySelector("#incomeBalance");
    const percentIncome = document.querySelector("#percentIncome");
    const expenseBalance = document.querySelector("#expenseBalance");
    const percentExpense = document.querySelector("#percentExpense");

    // Grab the elemnts from the table
    const table = document.querySelector(".table-container");
    const chartCont = document.querySelector(".myPieChart");

    // Declare a global variable 
    let previousTotalIncome = 0;
    let previousTotalExpense = 0;

    // Create an array for each income, total, expense, transactions and get transaction from localStorage
    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    // Store all the income and expenses in an arry for charts visualization and get from local Storage
    let incomeData = JSON.parse(localStorage.getItem("incomeData")) || [];

    // Store all the expenses in an array for charts visulaization and get it from localStorage
    let expenseData = JSON.parse(localStorage.getItem("expenseData")) || [];

    let chartDataValues = JSON.parse(localStorage.getItem("chartDataValues")) || [];

    // Create a general placeHolder function to store functions that is public
    function generalPlaceholder() {
        // Call the function to display it even when refreshed
        calculateTotalIncome();
        calculateTotalExpenses();
        updateTotalBalance();
        toggleChartVisibility();
        // Render for each transactions
        transactions.forEach(transaction => renderTransactions(transaction));
    }

    // Call the function
    generalPlaceholder();
    
    // Write a function to save transactions to localStorage
    function saveTransactions() {
        let saved = localStorage.setItem("transactions", JSON.stringify(transactions));
        
        // Send a msg
        if (saved !== null) {
            alert("Your transaction has been saved successfully!");
        }
    }

    // Write a function to save incomeData to localStorage
    function saveIncome() {  
        let savedIncome = localStorage.setItem("incomeData", JSON.stringify(incomeData));
    
        // Write  acondition
        if (savedIncome !== null) {
            alert("Your income has been saved!");
        }
    }

    // Write a function to save incomeData to localStorage
    function saveExpense() {  
        let savedExpenseData = localStorage.setItem("expenseData", JSON.stringify(expenseData));
    
        // Write  acondition
        if (savedExpenseData !== null) {
            alert("Your expenses has been saved!");
        }
    }

    // Add an eventListener on the addFunds BTN
    addFunds.addEventListener("click", addTransaction);

    // Write a function to add funds to the array
    function addTransaction() {
        // Show the addFunds section
        incomeCont.classList.remove("hidden");
        // Remove the sendFunds section
        expenseCont.classList.add("hidden");
    }

    sendFunds.addEventListener("click", addTransaction2);

    function addTransaction2() {
        // Show the sendFunds section
        expenseCont.classList.remove("hidden");
        // Remove the addFunds section
        incomeCont.classList.add("hidden");
    }

    // Add an eventListener on the execute1 btn
    execute1.addEventListener("click", getStatementValues)

    // Write a function to get the statenment values
    function getStatementValues() {
        
        // Get the values from the input
        let addAmountValue = addAmount.value.trim();
        const addDateValue = addDate.value.trim();
        const addDetailsValue = addDetails.value.trim();
        const addCategoryPlaceholder = addCategory.placeholder;

        // Covert the amount to a number
        addAmountValue = Number(addAmountValue);
    
        // Create an object with addFund properties
        const addFundProps = {
            id: Date.now(),
            amount: addAmountValue,
            date: addDateValue,
            type: "income",
            details: addDetailsValue,
            category: addCategoryPlaceholder
        }
    
        // Return Notthing if any of the inputs are not filled
        if(!addAmountValue || !addDateValue || !addDetailsValue){
            // Send a message
            alert('Pls fill the required fields!');
            // Clear the inputs
            addAmount.value = "";
            addDate.value = "";
            addDetails.value = "";
            return;
        }
    
        // Write a condition to not allow negative Numbers
        if (addAmountValue <= 0) {
            // Send a message
            alert("You can't add a negagtive number or 0!, Please try again!");
            return;
        }
    
        // Add a function to push the transaction to the array
        addStatementValues(addFundProps);
    }

    // Write a function to add the statement to the array
    function addStatementValues(transaction) {
        // Push the transaction to the array
        transactions.push(transaction);  

        toggleChartVisibility();

        // Selct every income amount
        selectIncome();

        // Clear all the values
        addAmount.value = "";
        addDate.value = "";
        addDetails.value = "";

        // SAve the transaction
        saveTransactions();

        // Render it in the UI
        renderTransactions(transaction);

        // It should reflect immediately after income is added
        calculateTotalIncome();
    }

    // Wrwite  a function to get all the values
    function chartNewValues() {
        chartDataValues = [newData1, newData];
        saveChartData();
        console.log(chartDataValues);

        // update chart
       myChart.data.datasets[0].data = chartDataValues;
       myChart.update();
    }

    // Write a function to save chartDataValues
    function saveChartData() {
        localStorage.setItem("chartDataValues", JSON.stringify(chartDataValues));
    }

    // Push the income Dta in ana array
    let newData1 = JSON.parse(localStorage.getItem("newData1")) || [];
    // Write a function to save NewData
    function saveNewData1() {
        localStorage.setItem("newData1", JSON.stringify(newData1));
    }

    // Write a function to select all the income and expense amounts and push it in the array
    function selectIncome() {
        // Push the income and expenses inside the array
        incomeData = transactions
        .filter(i => i.type === "income")
        .reduce((sum, i) => sum + i.amount, 0);

        newData1 = incomeData;

        chartNewValues();

        saveNewData1();
        
        // Save to localstorage
        saveIncome();    
        
        // console.log(newData1);
    }

    // Write a function to add the totalBalance and dsiplay it
    function calculateTotalIncome() {
        // Since there is a type filter it by the type and add them together
        let totalIncome = transactions
            .filter(income => income.type === "income")
            .reduce((sum, income) => sum + income.amount, 0);

        // Display it in the cards
        incomeBalance.textContent = `₦${totalIncome}.00`;
        
        // Calculate the %
        calculatePercent(totalIncome);

        updateTotalBalance();

        // Let the previousTotalIncome becom the total
        previousTotalIncome = totalIncome;

        // console.log(incomeData);
    }

    // Get the percentFromnLocalStorage
    let savedPercent = localStorage.getItem("incresePercent");
    // Retrieve it
    if (savedPercent !== null) {
        percentIncome.textContent = `+${savedPercent}%`;
    }

    // write a function to calculate the %
    function calculatePercent(percent) {
        // Write a condition to see if previousTotalIncome is 0 or not 0
        if (!previousTotalIncome || previousTotalIncome === 0) {
            percentIncome.textContent = "+0.00%";
            // Add a green color to it
            percentIncome.classList.add("green");
            return;
        }

        // Calculate the increase
        let increaeIncome = percent - previousTotalIncome;

        // Calculate it in percent
        let incresePercent = (increaeIncome / previousTotalIncome) * 100;

        // Check to avoid infinity and NaN
        if (!isFinite(incresePercent)) {
            percentIncome.textContent = "+0.00%";
            // percentTotal.textContent = "+0.00%";
            return;
        }

        // Save it to the localStorage
        localStorage.setItem("incresePercent", incresePercent.toFixed(2));

        // Add it to the textContent
        percentIncome.textContent = `+${incresePercent.toFixed(2)}%`;

        // console.log(total);
    }

    // Add an eventListener on the execute2 btn
    execute2.addEventListener("click", getExpenseStatements);

    // Write a function to get the statements from the inputs
    function getExpenseStatements() {
        // Get the values from the input
        let sendAmountValue = sendAmount.value.trim();
        const sendDateValue = sendDate.value.trim();
        const sendDetailsValue = sendDetails.value.trim();
        const sendCategoryPlaceholder = sendCategory.placeholder;

        // Covert the amount to a number
        sendAmountValue = Number(sendAmountValue);
    
        // Create an object with addFund properties
        const sendFundProps = {
            id: Date.now(),
            amount: sendAmountValue,
            date: sendDateValue,
            type: "expense",
            details: sendDetailsValue,
            category: sendCategoryPlaceholder
        }
    
        // Return Notthing if any of the inputs are not filled
        if(!sendAmountValue || !sendDateValue || !sendDetailsValue){
            // Send a message
            alert('Pls fill the required fields!');
            // Clear the inputs
            sendAmount.value = "";
            sendDate.value = "";
            sendDetails.value = "";
            return;
        }
    
        // Write a condition to not allow negative Numbers
        if (sendAmountValue <= 0) {
            // Send a message
            alert("You can't add a negagtive number or 0!, Please try again!");
            return;
        }
    
        // Add a function to push the transaction to the array
        addExpenseValues(sendFundProps);
    }

    // Write a function to add the statement to the array
    function addExpenseValues(transaction1) {
        // Push the transaction to the array
        transactions.push(transaction1);

        toggleChartVisibility();

        // It should reflect immediately after income is added
        selectExpense();

        // Clear all the values
        sendAmount.value = "";
        sendDate.value = "";
        sendDetails.value = "";

        // SAve the transaction
        saveTransactions();

        // Render it in the UI
        renderTransactions(transaction1)

        // Add each expenses together
        calculateTotalExpenses();

        // See the array
        // console.log(transactions);
    }

    // Push the expense Dta in ana array
    let newData = JSON.parse(localStorage.getItem("newData")) || [];
    // Write a function to save NewData
    function saveNewData() {
        localStorage.setItem("newData", JSON.stringify(newData));
    }

    // Write a function to add the totalBalance and dsiplay it
    function selectExpense() {
        // Push the expenses inside the array
        expenseData = transactions
            .filter(i => i.type === "expense")
            // .map(i => i.amount)
            .reduce((sum, i) => sum + i.amount, 0);

        // newData.push(expenseData);
        newData = expenseData;

        chartNewValues();
        
        saveNewData();

        // Save to localstorage
        saveExpense();    

        // console.log(newData);
    }

    // write a function to calculate the totla expenses
    function calculateTotalExpenses() {
        // Calculate the totalexpenses
        let expensesCost = transactions
            .filter(t => t.type === "expense")
            .reduce((sum, t) => sum + t.amount, 0);       
            
        // Display it in the cards
        expenseBalance.textContent = `₦${expensesCost}.00`;  

        updateTotalBalance()
        
        // Call the function to calc %
        calculateExpensePercent(expensesCost);   

        // Update it 
        previousTotalExpense = expensesCost;
    }

    // Get the % from localStorage and display it
    let savedExpensePercent = localStorage.getItem("expensePercent");
    if (savedExpensePercent !== null) {
        percentExpense.textContent = `${savedExpensePercent}%`;
    }

    // Write a function to calculate the expense %
    function calculateExpensePercent(expense) {
        // Check for if previousTotalExpense is 0 or not 
        if (!previousTotalExpense || previousTotalExpense === 0) {
            percentExpense.textContent = "+0.00%";
            percentExpense.classList.add("red");
            return;
        }

        // Calculate the  expense left
        let increseExpense = expense - previousTotalExpense;

        // Calculate the %
        let expensePercent = (increseExpense / previousTotalExpense) * 100;

        // Check to avoid infinity
        if (!isFinite(expensePercent)) {
            percentExpense.textContent = "+0.00";
            return;
        }

        // Display in the UI
        percentExpense.textContent = `${expensePercent.toFixed(2)}%`;

        // Save it in the localStorage
        localStorage.setItem("expensePercent", expensePercent.toFixed(2));
    }

    // Write a function to get totalBalance
    function updateTotalBalance() {
        let totalIncome = transactions
            .filter(t => t.type === "income")
            .reduce((sum, t) => sum + t.amount, 0);

        let totalExpenses = transactions
            .filter(t => t.type === "expense")
            .reduce((sum, t) => sum + t.amount, 0);

        let balance = totalIncome - totalExpenses;

        totalBalance.textContent = `₦${balance.toFixed(2)}`;

        localStorage.setItem("newBalance", balance.toFixed(2));
    }

    // write a function to display the UI
    function renderTransactions(transaction) {
        // Create a tr element
        let tr = document.createElement("tr");

        // Add a classList to the tr
        tr.classList.add("tr-family");

        // Show it in the div element
        tr.innerHTML = `
            <td>${transaction.date}</td>    
            <td id="special-td">${transaction.details}</td>    
            <td>₦${transaction.amount}.00</td>    
            <td>${transaction.category}</td>    
        `;

        // Append it to the table
        table.appendChild(tr);
    }

    // Make the search button work by adding an eventListener
    searchBar.addEventListener("keyup", searchTransactions);

    // Write  afunction to searchTransactions
    function searchTransactions() {
        // Get the values of the input and make case-insensitive
        const filter = searchBar.value.toLowerCase();

        // Get the entire rows element
        const allTransactions = document.querySelectorAll(".tr-family");

        // Loop through each transaction row and get the textContent of the details
        allTransactions.forEach(transactionRow => {
            // Get the textContent
            const text = transactionRow.querySelector("#special-td").textContent.toLocaleLowerCase();

            // Write a condition to display
            if (text.includes(filter)) {
                // Display it
                transactionRow.style.display = "";
            } else {
                // if not display none
                transactionRow.style.display = "none";
            }
        });
    }

    
    // Draw the pieChart
    // Grab the elements of the charts
    const ctx = document.querySelector("#myChart").getContext('2d');

    // Write a function to toggleChartVisibility
    function toggleChartVisibility() {
        if (transactions.length > 1) {
            chartCont.classList.remove("hidden-chart");
        } else {
            chartCont.classList.add("hidden-chart");
        }
    }

    let myChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Income', 'Expenses'],
            datasets: [{
                data: chartDataValues,
                backgroundColor: [
                    '#188c00',
                    '#e80f3e'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {display: true},
                title: {
                    text: "Income and Expenses Chart Presentation",
                    font: {size: 17},
                    display: true
                },
            } 
        }
    });

});