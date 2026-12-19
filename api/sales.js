module.exports = async function (req, res) {

    if (req.method !== "GET") {
        return res.status(405).end();
    }

    const planner = req.headers["x-planner"];

    if (!/^[a-f0-9-]{36}$/.test(planner)) {
        return res.status(400).end();
    }

    const key = process.env.SUPABASE_SECRET_KEY;

    const url = process.env.SUPABASE_URL
        + "/rest/v1/sales?planner=eq."
        + planner
        + "&order=id.desc&limit=50";

    res.setHeader("Cache-Control", "no-store");

    try {

        const response = await fetch(url, {

            headers: {
                apikey: key
            }

        });

        if (!response.ok) {
            throw new Error();
        }

        const data = await response.json();

        res.json(data);

    } catch {

        res.status(500).json({
            error: "Could not load sales"
        });

    }

};