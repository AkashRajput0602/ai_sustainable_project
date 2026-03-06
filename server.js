
const cors = require("cors");
const express = require("express");
const fs = require("fs");
const app = express();

app.use(cors());
app.use(express.json());

function log(prompt, response){
fs.appendFileSync("logs/promptLogs.txt", `PROMPT: ${prompt}\nRESPONSE: ${JSON.stringify(response)}\n\n`);
}

app.post("/generate-category", (req, res) => {

const {name, description} = req.body;

const result = {
primary_category: "Personal Care",
sub_category: "Oral Care",
seo_tags: [
"eco toothbrush",
"bamboo toothbrush",
"plastic free toothbrush"
],
sustainability_filters: [
"plastic-free",
"biodegradable"
]
};

log(name + " " + description, result);

res.json(result);

});


app.post("/impact-report", (req, res) => {

const {quantity, plastic_per_product} = req.body;

const plastic_saved = quantity * plastic_per_product;
const carbon_avoided = quantity * 0.05;

const result = {
plastic_saved: plastic_saved + " grams",
carbon_avoided: carbon_avoided + " kg",
impact_statement:
"This order helps reduce plastic waste and supports sustainable products."
};

log("impact calculation", result);

res.json(result);

});


app.listen(3000, ()=>console.log("Server running on port 3000"));
