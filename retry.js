function buildCorrectionPrompt(originalPrompt, error) {

  return `
Your previous response failed validation.

Error:
${error}

Please return ONLY valid JSON.

Original task:
${originalPrompt}
`;
}

module.exports = buildCorrectionPrompt;