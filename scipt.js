const form = document.querySelector("#sale");
const results = document.querySelector("#results");

let chart;

// Hide old results when inputs change

form.oninput = function () {
    results.hidden = true;
};

// Give each browser its own sales history

if (!localStorage.plannerId) {
    localStorage.plannerId = crypto.randomUUID();
}

const headers = {
    "x-planner": localStorage.plannerId,
    "Content-Type": "application/json"
};


// Get stock price

document.querySelector("#quote").onclick = async function () {

    const ticker = form.ticker.value.trim();

    if (!ticker) {
        Swal.fire("Enter a ticker first");
        return;
    }

    try {

        const response = await fetch(
            "/api/stock?symbol=" + encodeURIComponent(ticker)
        );

        if (!response.ok) {
            throw new Error();
        }

        const stock = await response.json();

        if (form.ticker.value.trim() !== ticker) {
            return;
        }

        results.hidden = true;
        form.sell.value = stock.price.toFixed(2);
        Swal.fire("Quote from " + stock.day, "$" + form.sell.value);

    } catch {

        Swal.fire("Quote unavailable. Enter a price manually.");

    }

};


// Calculate stock sale

form.onsubmit = async function (event) {

    event.preventDefault();

    const sale = {
        ticker: form.ticker.value.trim().toUpperCase(),
        kind: form.kind.value,
        day: form.day.value,
        shares: Number(form.shares.value),
        buy: Number(form.buy.value),
        sell: Number(form.sell.value),
        rate: Number(form.rate.value)
    };

    // Basic calculations
    const cost = sale.shares * sale.buy;
    const total = sale.shares * sale.sell;
    const gain = total - cost;
    let tax = 0;

    if (gain > 0) {
        tax = gain * sale.rate / 100;
    }

    // Display results

    results.hidden = false;

    document.querySelector("#numbers").textContent =
        "Gain/loss (USD): " + gain.toFixed(2) +
        " | Tax: $" + tax.toFixed(2) +
        " | After tax: $" + (total - tax).toFixed(2);


    // Chart.js

    if (chart) {
        chart.destroy();
    }

    chart = new Chart("chart", {

        type: "bar",

        data: {

            labels: ["Cost", "Sale", "After tax"],

            datasets: [{
                label: "USD",
                data: [cost, total, total - tax]
            }]

        }

    });


    // Save sale if checkbox is selected

    if (!form.save.checked) {
        return;
    }

    form.save.checked = false;

    try {

        const response = await fetch("/api/save", {

            method: "POST",
            headers: headers,
            body: JSON.stringify(sale)

        });

        if (!response.ok) {
            throw new Error();
        }

        Swal.fire("Sale saved!");
        loadSales();

    } catch {

        Swal.fire("Could not save the sale.");

    }

};


// Display saved sales

async function loadSales() {

    const list = document.querySelector("#history");

    try {

        const response = await fetch("/api/sales", {
            headers: headers
        });

        if (!response.ok) {
            throw new Error();
        }

        const sales = await response.json();

        let text = "";

        if (sales.length === 0) {
            text = "No sales saved yet.";
        }

        for (const sale of sales) {

            text += sale.day + " | " +
                    sale.kind + " | " +
                    sale.ticker + " | " +
                    sale.shares + " shares at $" +
                    sale.sell + "\n";

        }

        list.innerText = text;

    } catch {

        list.innerText = "Could not load saved sales.";

    }

}

loadSales();