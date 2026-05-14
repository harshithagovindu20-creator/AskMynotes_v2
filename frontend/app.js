document.addEventListener("DOMContentLoaded", () => {

    console.log("APP JS WORKING ✅");

    // FILE UPLOAD
    const pdfInput = document.querySelector("#pdf-input");
    const uploadStatus = document.querySelector("#upload-status");

    // QUESTION SECTION
    const question = document.querySelector("#question");
    const askBtn = document.querySelector("#ask-btn");
    const status = document.querySelector("#status");
    const answerBox = document.querySelector("#answer");
    const answerText = document.querySelector("#answer-text");

    // FILE UPLOAD LOGIC
    pdfInput.addEventListener("change", () => {

        const file = pdfInput.files[0];

        if (!file) {
            uploadStatus.textContent = "No file uploaded yet.";
            return;
        }

        uploadStatus.textContent =
            `Selected "${file.name}" (ready ✅)`;
    });

    // QUESTION BUTTON LOGIC
    askBtn.addEventListener("click", () => {

        const q = question.value.trim();

        if (!q) {
            alert("Please enter a question");
            return;
        }

        status.textContent = "Thinking...";

        // SHOW ANSWER BOX
        answerBox.hidden = false;

        // FAKE RESPONSE
        setTimeout(() => {

            answerText.textContent =
                "You asked: " + q;

            status.textContent = "Done ✅";

        }, 1000);

    });

});