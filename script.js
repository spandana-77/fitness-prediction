const API_URL = "http://localhost:5000/api/predict";

const predictBtn = document.getElementById("predictBtn");
const resultDiv = document.getElementById("result");

predictBtn.addEventListener("click", async () => {

  resultDiv.innerHTML = "Analyzing health profile...";

  const data = {
    age: document.getElementById("age").value,
    gender: document.getElementById("gender").value,
    weight: document.getElementById("weight").value,
    height: document.getElementById("height").value,
    disease: document.getElementById("disease").value,
    activity: document.getElementById("activity").value,
  };

  try {

    const response = await fetch(API_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(data),
    });

    const result = await response.json();

    const text =
      result.content?.map((b) => b.text).join("\n") ||
      "No prediction generated.";

    resultDiv.innerText = text;

  } catch (error) {

    resultDiv.innerHTML =
      "⚠️ Error connecting to AI service.";

  }

});