const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/generate", async (req, res) => {
    const { gender, occasion, color, budget } = req.body;

    const prompt = `Suggest a stylish outfit for ${occasion}.
Preferred color: ${color}.
Budget: ${budget}.
Include accessories and styling tips.`;

    try {
        // If no API key is configured, respond from a local outfit catalog for testing
        if (!process.env.GEMINI_API_KEY) {
            console.log("GEMINI_API_KEY not set — using local outfit catalog for testing.");

            const outfitCatalog = [
                { id: 'saree', name: 'Saree (Silk/Chiffon)', genders: ['female'], occasions: ['Wedding','Party','Traditional'], bullets: ['Saree drape in chosen fabric', 'Contrasting embroidered blouse', 'Heels or sandals', 'Statement jewelry (earrings/bangles)'] , budgets: ['Medium','High'] },
                { id: 'lehenga', name: 'Lehenga', genders: ['female'], occasions: ['Wedding','Party','Traditional'], bullets: ['Embroidered lehenga skirt','Matching choli/blouse','Dupatta','Heels and heavy jewelry'], budgets: ['High'] },
                { id: 'gown', name: 'Evening Gown', genders: ['female'], occasions: ['Party','Formal'], bullets: ['Floor-length gown','Heels','Clutch','Delicate jewelry'], budgets: ['Medium','High'] },
                { id: 'dress', name: 'Midi/Wrap Dress', genders: ['female','unisex'], occasions: ['Casual','Party','Office'], bullets: ['Flattering wrap or midi silhouette','Neutral heels or flats','Minimal jewelry'], budgets: ['Low','Medium','High'] },
                { id: 'blouse-skirt', name: 'Blouse + Skirt', genders: ['female'], occasions: ['Office','Casual','Party'], bullets: ['Tailored skirt','Fitted blouse','Block heels','Layered necklaces'], budgets: ['Low','Medium'] },
                { id: 'suit', name: 'Suit (Women)', genders: ['female'], occasions: ['Office','Formal'], bullets: ['Tailored blazer','Matching trousers or skirt','Heels or loafers','Minimal jewelry'], budgets: ['Medium','High'] },
                { id: 'kurta', name: 'Kurta (Casual/Ethnic)', genders: ['male','female','unisex'], occasions: ['Casual','Traditional','Office'], bullets: ['Comfortable kurta','Churidar or trousers','Simple shoes','Subtle accessories'], budgets: ['Low','Medium'] },
                { id: 'sherwani', name: 'Sherwani', genders: ['male'], occasions: ['Wedding','Traditional'], bullets: ['Embroidered sherwani','Churidar','Mojaris','Dupatta optional'], budgets: ['High'] },
                { id: 'bandhgala', name: 'Bandhgala', genders: ['male'], occasions: ['Formal','Wedding'], bullets: ['Tailored bandhgala jacket','Trousers','Leather shoes','Pocket square'], budgets: ['Medium','High'] },
                { id: 'shirt-trousers', name: 'Shirt + Trousers', genders: ['male','unisex'], occasions: ['Office','Formal'], bullets: ['Crisp button-down shirt','Tailored trousers','Oxfords/Loafers'], budgets: ['Low','Medium','High'] },
                { id: 'polo-chinos', name: 'Polo + Chinos', genders: ['male','unisex'], occasions: ['Casual','Smart Casual'], bullets: ['Smart polo shirt','Chinos','Loafers or sneakers'], budgets: ['Low','Medium'] },
                { id: 'jeans-tee', name: 'Jeans + Tee', genders: ['male','female','unisex'], occasions: ['Casual'], bullets: ['Fitted tee','Comfortable jeans','Sneakers or flats'], budgets: ['Low'] },
                { id: 'athleisure', name: 'Athleisure', genders: ['male','female','unisex'], occasions: ['Gym','Casual'], bullets: ['Performance top','Leggings or joggers','Trainers'], budgets: ['Low','Medium'] },
                { id: 'tuxedo', name: 'Tuxedo', genders: ['male'], occasions: ['Formal','Black Tie'], bullets: ['Black tuxedo jacket','Trousers','Bow tie','Patent shoes'], budgets: ['High'] },
                { id: 'coat-trench', name: 'Coat/Trench', genders: ['male','female','unisex'], occasions: ['Cold Weather','Casual','Office'], bullets: ['Warm coat or trench','Layered outfits underneath','Boots or formal shoes'], budgets: ['Medium','High'] },
                { id: 'swimwear', name: 'Swimwear', genders: ['male','female','unisex'], occasions: ['Beach','Pool'], bullets: ['Swimsuit or trunks','Coverup or sarong','Sandals'], budgets: ['Low','Medium'] },
                { id: 'kimono', name: 'Kimono', genders: ['female','male'], occasions: ['Traditional','Cultural'], bullets: ['Traditional kimono','Obi belt','Sandals'], budgets: ['Medium','High'] },
                { id: 'cheongsam', name: 'Cheongsam/Qipao', genders: ['female'], occasions: ['Formal','Cultural'], bullets: ['Form-fitting cheongsam','Heels or flats','Minimal jewelry'], budgets: ['Medium','High'] },
                { id: 'hanbok', name: 'Hanbok', genders: ['female','male'], occasions: ['Cultural','Traditional'], bullets: ['Traditional hanbok ensemble','Comfortable shoes'], budgets: ['Medium'] },
                { id: 'abaya', name: 'Abaya', genders: ['female'], occasions: ['Religious','Cultural','Casual'], bullets: ['Flowing abaya','Modest accessories'], budgets: ['Low','Medium'] },
                { id: 'kaftan', name: 'Kaftan', genders: ['female','male','unisex'], occasions: ['Casual','Beach','Traditional'], bullets: ['Loose kaftan','Sandals or flats','Statement jewelry optional'], budgets: ['Low','Medium'] }
            ];

            // helper to match budgets
            function budgetMatches(itemBudgets, reqBudget) {
                if (!reqBudget) return true;
                return itemBudgets.includes(reqBudget) || itemBudgets.length === 0;
            }

            const requestedOccasion = (occasion || '').toString();
            const occLower = requestedOccasion.toLowerCase();
            const wantAll = requestedOccasion === 'All' || requestedOccasion === 'all' || requestedOccasion === '';

            // filter by gender and occasion and budget
            const matches = outfitCatalog.filter(it => {
                const genders = it.genders || [];
                const occs = it.occasions || [];
                const genderOk = (gender && gender.length) ? (genders.includes(gender.toLowerCase()) || genders.includes('unisex') || genders.includes(gender.toLowerCase())) || (genders.some(g=> g.toLowerCase() === gender.toLowerCase())) : true;
                const occOk = wantAll ? true : occs.some(o => o.toLowerCase() === occLower) || occs.some(o => o.toLowerCase() === requestedOccasion.toLowerCase());
                const budgetOk = budgetMatches(it.budgets, budget);
                return genderOk && occOk && budgetOk;
            });

            // If no matches found, return top suggestions (relaxed filters)
            let results = matches;
            if (!results || results.length === 0) {
                results = outfitCatalog.filter(it => budgetMatches(it.budgets, budget));
            }

            // Format options as structured objects
            const options = results.map(it => ({
                title: it.name,
                bullets: it.bullets.map(b => b.replace(/\{color\}/g, color || 'your chosen color')),
                meta: `Suitable for: ${it.occasions.join(', ')} | Budget: ${it.budgets.join(', ')}`
            }));

            return res.json({ options });
        }
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: prompt }]
                    }]
                })
            }
        );

        const data = await response.json();

        console.log("Gemini Full Response:", JSON.stringify(data, null, 2));

        if (data.candidates && data.candidates.length > 0) {
            const aiText = data.candidates[0].content.parts[0].text;
            res.json({ result: aiText });
        } else if (data.error) {
            res.json({ result: "Gemini API Error: " + data.error.message });
        } else {
            res.json({ result: "Unexpected response from Gemini API." });
        }

    } catch (error) {
        console.error("Server Error:", error);
        res.status(500).json({ result: "Server error occurred." });
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
