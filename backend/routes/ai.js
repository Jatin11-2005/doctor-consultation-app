const express = require("express");
const router = express.Router();

// Test route
router.get("/", (req, res) => {
  res.send("AI route working");
});

// Prediction route
router.post("/predict", (req, res) => {
  let { symptoms } = req.body;

  symptoms = symptoms.map((symptom) =>
    symptom.toLowerCase().trim()
  );

  if (!symptoms || symptoms.length === 0) {
    return res.status(400).json({
      error: "No symptoms provided",
    });
  }

  const diseaseData = [
    {
      symptoms: ["fever", "cough", "cold"],
      disease: "Common Cold",
      doctor: "General Physician",
    },
    {
      symptoms: ["fever", "headache", "vomiting"],
      disease: "Viral Fever",
      doctor: "General Physician",
    },
    {
      symptoms: ["chest pain", "breathlessness"],
      disease: "Heart Disease",
      doctor: "Cardiologist",
    },
    {
      symptoms: ["itching", "rash"],
      disease: "Skin Allergy",
      doctor: "Dermatologist",
    },
    {
      symptoms: ["stress", "anxiety"],
      disease: "Mental Health Issue",
      doctor: "Psychiatrist",
    },
  ];

  let bestMatch = null;
  let maxMatch = 0;

  diseaseData.forEach((item) => {
    const matchCount = item.symptoms.filter((symptom) =>
      symptoms.includes(symptom)
    ).length;

    if (matchCount > maxMatch) {
      maxMatch = matchCount;
      bestMatch = item;
    }
  });

  if (!bestMatch) {
    return res.json({
      disease: "Not sure",
      doctor: "General Physician",
    });
  }

  const confidence = Math.round(
  (maxMatch / bestMatch.symptoms.length) * 100
);

res.json({
  disease: bestMatch.disease,
  doctor: bestMatch.doctor,
  confidence: confidence,
});
});

module.exports = router;