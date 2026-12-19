module.exports = async function (req, res) {

    if (req.method !== "GET") {
        return res.status(405).end();
    }

    const symbol = String(req.query.symbol || "").toUpperCase();

    const key = process.env.ALPHA_KEY;

    if (!/^[A-Z][A-Z0-9.-]{0,9}$/.test(symbol)) {
        return res.status(400).json({
            error: "Invalid stock symbol"
        });
    }

    try {

        const url = "https://www.alphavantage.co/query?function=GLOBAL_QUOTE"
            + "&symbol=" + symbol
            + "&apikey=" + key;

        const response = await fetch(url);

        const data = await response.json();

        const stock = data["Global Quote"];

        if (!response.ok || !stock || !stock["05. price"]) {

            return res.status(400).json({
                error: "Stock price unavailable"
            });

        }

        res.json({
            price: Number(stock["05. price"]),
            day: stock["07. latest trading day"]
        });

    } catch {

        res.status(500).json({
            error: "Could not get stock price"
        });

    }

};