const { z } = require("zod");

const schemas = {
  resume: z.object({
    name: z.string(),
    skills: z.array(z.string()),
    experience: z.string(),
    confidence: z.number()
  }),

  product: z.object({
    title: z.string(),
    price: z.number(),
    features: z.array(z.string())
  })
};

module.exports = schemas;