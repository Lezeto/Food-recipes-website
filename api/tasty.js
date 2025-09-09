// api/tasty.js
export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { query } = req.query;
  if (!query) {
    return res.status(400).json({ error: "Missing query parameter" });
  }

  try {
    const response = await fetch(
      `https://tasty.p.rapidapi.com/recipes/auto-complete?prefix=${encodeURIComponent(
        query 
      )}`,
      {
        method: "GET",
        headers: {
          "x-rapidapi-key": process.env.TASTY_API_KEY, // stored in Vercel environment variables
          "x-rapidapi-host": "tasty.p.rapidapi.com",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
