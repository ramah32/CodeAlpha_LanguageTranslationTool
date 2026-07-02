document
    .getElementById("translateBtn")
    .addEventListener("click", translate);

async function translate() {

    const text = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLanguage").value;
    const target = document.getElementById("targetLanguage").value;

    if (text.trim() === "") {
        alert("Please enter some text.");
        return;
    }

    const response = await fetch("/translate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            text,
            source,
            target
        })
    });

    const data = await response.json();

    if (data.error) {
        alert(data.error);
        return;
    }

    document.getElementById("outputText").value = data.translated;
}

document
    .getElementById("copyBtn")
    .addEventListener("click", copyTranslation);

function copyTranslation() {

    const translatedText =
        document.getElementById("outputText").value;

    if (translatedText.trim() === "") {

        alert("There is no translated text to copy.");

        return;

    }

    navigator.clipboard.writeText(translatedText);

    alert("Translation copied successfully!");
}