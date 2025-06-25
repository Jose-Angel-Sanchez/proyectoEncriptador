function encryptText() {
    let copyBtn = document.querySelector("#btn-copy");
    let inputText = document.getElementById('input-text').value;
    let messageTitle = document.getElementById("no-message");
    let outputText = document.getElementById("output-text");
    let mascotImg = document.querySelector(".mascot-img img");
    let encrypted = inputText
        .replace(/e/gi, "enter")
        .replace(/i/gi, "imes")
        .replace(/a/gi, "ai")
        .replace(/o/gi, "ober")
        .replace(/u/gi, "ufat");
    if (inputText.length > 0) {
        outputText.value = encrypted;
        messageTitle.innerText = "Text encrypted successfully:";
        mascotImg.style.display = "none";
        outputText.style.display = "block";
        copyBtn.style.display = "flex";
    } else {
        mascotImg.style.display = "block";
        outputText.value = "";
        messageTitle.innerText = "No message found";
        copyBtn.style.display = "none";
        alert("Please enter at least one character.");
    }
}

function decryptText() {
    let copyBtn = document.querySelector("#btn-copy");
    let inputText = document.getElementById('input-text').value;
    let messageTitle = document.getElementById("no-message");
    let outputText = document.getElementById("output-text");
    let mascotImg = document.querySelector(".mascot-img img");
    let decrypted = inputText
        .replace(/enter/gi, "e")
        .replace(/imes/gi, "i")
        .replace(/ai/gi, "a")
        .replace(/ober/gi, "o")
        .replace(/ufat/gi, "u");
    if (inputText.length > 0) {
        outputText.value = decrypted;
        messageTitle.innerText = "Text decrypted successfully:";
        outputText.style.display = "block";
        mascotImg.style.display = "none";
        copyBtn.style.display = "flex";
    } else {
        mascotImg.style.display = "block";
        outputText.value = "";
        messageTitle.innerText = "No message found";
        copyBtn.style.display = "none";
        alert("Please enter at least one character.");
    }
}

document.getElementById("btn-encrypt").onclick = encryptText;
document.getElementById("btn-decrypt").onclick = decryptText;
document.getElementById("btn-copy").onclick = function() {
    let outputText = document.getElementById("output-text");
    outputText.removeAttribute("disabled");
    outputText.select();
    navigator.clipboard.writeText(outputText.value);
    outputText.setAttribute("disabled", true);
    outputText.blur();
    let messageTitle = document.getElementById("no-message");
    messageTitle.innerText = "Text copied to clipboard!";
    setTimeout(() => {
        messageTitle.innerText = "No message found";
    }, 1500);
};

