
# AI Sustainable Commerce Project

Modules Implemented

1. AI Auto Category Generator
2. AI Impact Reporting Generator

Tech Stack
Node.js
Express
JSON API

Run Project

npm install
node server.js

API

POST /generate-category

{
"name":"Bamboo Toothbrush",
"description":"Eco friendly toothbrush"
}

POST /impact-report

{
"quantity":50,
"plastic_per_product":20
}
