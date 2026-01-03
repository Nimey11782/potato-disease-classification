function showPreview() {
    const fileInput = document.getElementById("imageInput");
    const preview = document.getElementById("preview");

    const file = fileInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function () {
        preview.src = reader.result;
        preview.style.display = "block";
    };

    reader.readAsDataURL(file);
}
async function predict() {
    const fileInput = document.getElementById("imageInput");
    const resultText = document.getElementById("result");

    if (fileInput.files.length === 0) {
        resultText.innerText = "Please upload an image first.";
        return;
    }

    const formData = new FormData();
    formData.append("file", fileInput.files[0]);

    resultText.innerText = "Predicting...";

    try {
        const response = await fetch("http://127.0.0.1:8000/predict", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        resultText.innerText =
            `Prediction: ${data.prediction}
             Confidence: ${(data.confidence * 100).toFixed(2)}%`;

    } catch (error) {
        resultText.innerText = "Error connecting to server.";
    }
}
