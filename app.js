document.addEventListener("DOMContentLoaded", function () {
    const totalBillInput = document.getElementById("total-bill");
    const tipPercentageInput = document.getElementById("tip-percentage");
    const peopleCountElement = document.getElementById("people-count");
    const minusButton = document.getElementById("minus");
    const plusButton = document.getElementById("plus");
    const calculateButton = document.getElementById("calculate");
    const finalBillElement = document.getElementById("final-bill");
    const tipAmountElement = document.getElementById("tip-amount");
    const taxAmountElement = document.getElementById("tax-amount");
    const totalPerPersonElement = document.getElementById("total-per-person");

    let peopleCount = 1;

    minusButton.addEventListener("click", function () {
        if (peopleCount > 1) {
            peopleCount--;
            peopleCountElement.textContent = peopleCount;
        }
    });

    plusButton.addEventListener("click", function () {
        peopleCount++;
        peopleCountElement.textContent = peopleCount;
    });

    calculateButton.addEventListener("click", function () {
        const totalBill = parseFloat(totalBillInput.value);
        const tipPercentage = parseFloat(tipPercentageInput.value);
        const taxRate = 5; // 5% tax

        if (isNaN(totalBill) || isNaN(tipPercentage) || totalBill <= 0) {
            alert("Please enter valid values for total bill and tip percentage.");
            return;
        }

        const tipAmount = (totalBill * tipPercentage) / 100;
        const taxAmount = (totalBill * taxRate) / 100;
        const finalBill = totalBill + tipAmount + taxAmount;
        const totalPerPerson = finalBill / peopleCount;

        finalBillElement.textContent = finalBill.toFixed(2);
        tipAmountElement.textContent = tipAmount.toFixed(2);
        taxAmountElement.textContent = taxAmount.toFixed(2);
        totalPerPersonElement.textContent = totalPerPerson.toFixed(2);
    });
});
