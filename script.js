function triggerMascotBounce() {
    const mascotContainer = document.querySelector('.mascot-img');
    mascotContainer.classList.remove('bounce');
    // Forzar reflow para reiniciar la animación si ya estaba
    void mascotContainer.offsetWidth;
    mascotContainer.classList.add('bounce');
}

function showErrorModal() {
    const modal = document.getElementById('modal-error');
    modal.classList.remove('modalTextErrorClose');
    modal.classList.add('modalTextError');
    modal.style.display = 'block';
    // Auto-dismiss after 3 seconds
    if (showErrorModal._timeout) clearTimeout(showErrorModal._timeout);
    showErrorModal._timeout = setTimeout(() => {
        hideErrorModal();
    }, 3000);
}

function hideErrorModal() {
    const modal = document.getElementById('modal-error');
    modal.classList.remove('modalTextError');
    modal.classList.add('modalTextErrorClose');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 500);
}

document.getElementById('error-message').onclick = hideErrorModal;

function triggerButtonPop(btn) {
    btn.classList.remove('clicked');
    void btn.offsetWidth;
    btn.classList.add('clicked');
}

function showSuccessModal(message) {
    const modal = document.getElementById('modal-message-copied');
    modal.querySelector('p').innerText = message;
    modal.classList.remove('mensaje-copiado-salida');
    modal.classList.add('mensaje-copiado-entrada');
    modal.style.display = 'block';
    setTimeout(() => {
        modal.classList.remove('mensaje-copiado-entrada');
        modal.classList.add('mensaje-copiado-salida');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 900); // salida
    }, 2600); // visible 2.6 segundos
}

function encryptText() {
    let copyBtn = document.querySelector("#btn-copy");
    let inputText = document.getElementById('input-text').value;
    let messageTitle = document.getElementById("no-message");
    let outputText = document.getElementById("output-text");
    let mascotImg = document.querySelector(".mascot-img img");
    let encryptBtn = document.getElementById('btn-encrypt');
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
        triggerMascotBounce();
        triggerButtonPop(encryptBtn);
        showSuccessModal('Text encrypted successfully!');
    } else {
        mascotImg.style.display = "block";
        outputText.value = "";
        messageTitle.innerText = "No message found";
        copyBtn.style.display = "none";
        showErrorModal();
    }
}

function decryptText() {
    let copyBtn = document.querySelector("#btn-copy");
    let inputText = document.getElementById('input-text').value;
    let messageTitle = document.getElementById("no-message");
    let outputText = document.getElementById("output-text");
    let mascotImg = document.querySelector(".mascot-img img");
    let decryptBtn = document.getElementById('btn-decrypt');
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
        triggerMascotBounce();
        triggerButtonPop(decryptBtn);
        showSuccessModal('Text decrypted successfully!');
    } else {
        mascotImg.style.display = "block";
        outputText.value = "";
        messageTitle.innerText = "No message found";
        copyBtn.style.display = "none";
        showErrorModal();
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
    showSuccessModal('Text copied to clipboard!');
    setTimeout(() => {
        // Reset UI to initial state
        outputText.value = "";
        outputText.style.display = "none";
        messageTitle.innerText = "No message found";
        document.querySelector(".mascot-img img").style.display = "block";
        document.querySelector("#btn-copy").style.display = "none";
    }, 1500);
};

window.addEventListener('DOMContentLoaded', function() {
    var modal = document.getElementById('modal-message-copied');
    if (modal) {
        modal.style.display = 'none';
        modal.classList.remove('mensaje-copiado-entrada', 'mensaje-copiado-salida');
    }
});

