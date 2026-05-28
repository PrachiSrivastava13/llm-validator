LLM Output Validator

Overview

LLM Output Validator is a backend project built using Node.js and Express.js that validates structured responses generated from prompts.

The system accepts user prompts through an API endpoint and returns clean JSON responses.

⸻

Features

* REST API using Express.js
* Structured JSON response handling
* Prompt-based response generation
* Backend validation flow
* API testing with Thunder Client

⸻

Tech Stack

* Node.js
* Express.js
* JavaScript
* Thunder Client

⸻

Project Structure

llm-validator/
│
├── server.js
├── validator.js
├── gemini.js
├── schemas.js
├── retry.js
├── README.md
├── package.json
└── .env

⸻

API Endpoint

POST /call

Request Body:

{
  "schema": "resume",
  "prompt": "Generate resume data for a frontend developer fresher"
}

Example Response:

{
  "success": true,
  "attempts": 1,
  "data": {
    "name": "Prachi",
    "skills": [
      "React",
      "Node.js",
      "JavaScript"
    ],
    "experience": "Fresher"
  }
}

⸻

How to Run the Project

Install dependencies:

npm install

Run server:

node server.js

Server runs on:

http://localhost:3000

⸻

Future Improvements

* Real Gemini API integration
* Retry mechanism enhancement
* Advanced schema validation
* Database logging
* Frontend integration