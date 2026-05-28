const callGemini = require("./gemini");

async function validateLLM(schemaName, prompt) {

  try {

    // Get raw response
    const raw = await callGemini(prompt);

    // Convert JSON string to object
    const parsed = JSON.parse(raw);

    return {
      success: true,
      attempts: 1,
      data: parsed
    };

  } catch (err) {

    return {
      success: false,
      error: err.message
    };
  }
}

module.exports = validateLLM;