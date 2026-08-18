// ==========================================
// ADD STUDENT - SCHOOLMS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // PHOTO PREVIEW
    // ==========================

    const photoInput = document.getElementById("student-photo");
    const previewPhoto = document.getElementById("preview-photo");

    if (photoInput && previewPhoto) {

        photoInput.addEventListener("change", function () {

            const file = this.files[0];

            if (file) {

                const reader = new FileReader();

                reader.onload = function (e) {

                    previewPhoto.src = e.target.result;

                };

                reader.readAsDataURL(file);

            }

        });

    }

    // ==========================
    // TABS
    // ==========================

    const tabs = document.querySelectorAll(".tab-btn");
    const contents = document.querySelectorAll(".tab-content");
    const progress = document.querySelector(".progress");

    let currentTab = 0;

    function showTab(index) {

        tabs.forEach(tab => tab.classList.remove("active"));
        contents.forEach(content => content.classList.remove("active"));

        tabs[index].classList.add("active");
        contents[index].classList.add("active");

        const percent = ((index + 1) / tabs.length) * 100;

        progress.style.width = percent + "%";

        currentTab = index;

    }

    tabs.forEach((tab, index) => {

        tab.addEventListener("click", () => {

            showTab(index);

        });

    });

    // ==========================
    // NEXT BUTTON
    // ==========================

    document.querySelectorAll(".btn-next").forEach(btn => {

        btn.addEventListener("click", () => {

            if (currentTab < tabs.length - 1) {

                showTab(currentTab + 1);

            }

        });

    });

    // ==========================
    // PREVIOUS BUTTON
    // ==========================

    document.querySelectorAll(".btn-prev").forEach(btn => {

        btn.addEventListener("click", () => {

            if (currentTab > 0) {

                showTab(currentTab - 1);

            }

        });

    });

    // ==========================
    // INITIAL TAB
    // ==========================

    showTab(0);

    // ==========================
// FORM VALIDATION
// ==========================

const form = document.querySelector(".student-form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const requiredFields = form.querySelectorAll(
            "input[type='text'], input[type='email'], input[type='date'], select"
        );

        let isValid = true;

        requiredFields.forEach(field => {

            if (field.value.trim() === "") {

                field.style.borderColor = "#ef4444";
                isValid = false;

            } else {

                field.style.borderColor = "#d1d5db";

            }

        });

        const password = document.getElementById("password");
        const confirmPassword = document.getElementById("confirm-password");

        if (password && confirmPassword) {

            if (password.value !== confirmPassword.value) {

                alert("❌ Les mots de passe ne correspondent pas.");

                confirmPassword.focus();

                return;

            }

        }

        if (!isValid) {

            alert("⚠️ Veuillez remplir tous les champs obligatoires.");

            return;

        }

     let numero = parseInt(localStorage.getItem("lastMatricule")) || 1;
     localStorage.setItem("lastMatricule", numero + 1);

     alert("✅ Élève enregistré avec succès !");

        // Vide fòm nan
     form.reset();
     matriculeInput.value = "";

     const qrContainer = document.getElementById("qrcode");

    if (qrContainer) {

    qrContainer.innerHTML = "";

    new QRCode(qrContainer, {

        text: matriculeInput.value,

        width: 150,

        height: 150

    });

}

        // Reyajiste foto a
    const previewPhoto = document.getElementById("preview-photo");
    if (previewPhoto) {
    previewPhoto.src = "../assets/images/avatar.png";
}

    // Jenere nouvo matricule a
    genererMatricule();

    // Retounen sou premye onglet la
    showTab(0);

        // Nan pwochen etap la, isit la n ap voye done yo nan bazdone.

    });

}

// ==========================
// GÉNÉRATION AUTOMATIQUE DU MATRICULE
// ==========================

const nomInput = document.getElementById("nom");
const prenomInput = document.getElementById("prenom");
const matriculeInput = document.getElementById("matricule");

function genererMatricule() {

    if (!nomInput || !prenomInput || !matriculeInput) return;

    const nom = nomInput.value.trim().toUpperCase();

    const prenom = prenomInput.value
        .trim()
        .toUpperCase()
        .replace(/\s+/g, "_");

    if (nom === "" || prenom === "") {

        matriculeInput.value = "";

        return;

    }

    let numero = parseInt(localStorage.getItem("lastMatricule")) || 1;

    const position = String(numero).padStart(3, "0");

    matriculeInput.value = `${prenom}_${nom.charAt(0)}_${position}`;

}

nomInput.addEventListener("input", genererMatricule);
prenomInput.addEventListener("input", genererMatricule);

nomInput.addEventListener("input", genererMatricule);
prenomInput.addEventListener("input", genererMatricule);


});