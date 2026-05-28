async function callGemini(prompt) {

  // Mock response from Gemini
  const response = {
    name: "Prachi",
    skills: ["React", "Node.js", "JavaScript"],
    experience: "Fresher"
  };

  // Return valid JSON string
  return JSON.stringify(response);
}

module.exports = callGemini;