module.exports = async function (req, res) {

    if (req.method !== "POST") {
        return res.status(405).end();
    }

    const planner = req.headers["x-planner"];

    if (!/^[a-f0-9-]{36}$/.test(planner)) {
        return res.status(400).end();
    }

    const sale = req.body;

    if (!sale) {
        return res.status(400).end();
    }

    const url = process.env.SUPABASE_URL + "/rest/v1/sales";

    const key = process.env.SUPABASE_SECRET_KEY;

    try {

        const response = await fetch(url, {

            method: "POST",

            headers: {
                apikey: key,
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                planner: planner,
                ticker: sale.ticker,
                shares: sale.shares,
                buy: sale.buy,
                sell: sale.sell,
                rate: sale.rate,
                kind: sale.kind,
                day: sale.day
            })

        });

        if (!response.ok) {

            return res.status(400).json({
                error: "Could not save sale"
            });

        }

        res.status(201).json({
            message: "Sale saved"
        });

    } catch {

        res.status(500).json({
            error: "Database error"
        });

    }

};