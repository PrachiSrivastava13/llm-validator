const express = require("express");

const validateLLM = require("./validator");

const app = express();

app.use(express.json());

app.post("/call", async (req, res) => {

  try {

    const { schema, prompt } = req.body;

    const result = await validateLLM(schema, prompt);

    res.json(result);

  } catch (err) {

    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});