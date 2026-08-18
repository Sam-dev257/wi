// ==========================================
// ADD TEACHER - SCHOOLMS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // PHOTO PREVIEW
    // ==========================

    const photoInput = document.getElementById("teacher-photo");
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

        if (progress) {

            const percent = ((index + 1) / contents.length) * 100;
            progress.style.width = percent + "%";

        }

        currentTab = index;

    }

    showTab(0);
        // ==========================
    // NAVIGATION ENTRE LES ONGLETS
    // ==========================

    const nextButtons = document.querySelectorAll(".btn-next");
    const prevButtons = document.querySelectorAll(".btn-prev");

    nextButtons.forEach(button => {

        button.addEventListener("click", () => {

            if (currentTab < contents.length - 1) {

                showTab(currentTab + 1);

            }

        });

    });

    prevButtons.forEach(button => {

        button.addEventListener("click", () => {

            if (currentTab > 0) {

                showTab(currentTab - 1);

            }

        });

    });

    // ==========================
    // CLIQUER SUR LES TABS
    // ==========================

    tabs.forEach((tab, index) => {

        tab.addEventListener("click", () => {

            showTab(index);

        });

    });

    // ==========================
    // GÉNÉRATION AUTOMATIQUE
    // ID PROFESSEUR
    // ==========================

    const teacherId = document.getElementById("teacher-id");

    function generateTeacherID() {

        if (!teacherId) return;

        let number = parseInt(localStorage.getItem("lastTeacher")) || 1;

        teacherId.value = "TCH" + String(number).padStart(3, "0");

    }

    generateTeacherID();

        // ==========================
    // GÉNÉRATION DU USERNAME
    // ==========================

    const firstName = document.getElementById("prenom");
    const lastName = document.getElementById("nom");
    const username = document.getElementById("username");

    function generateUsername() {

        if (!firstName || !lastName || !username) return;

        const prenom = firstName.value
            .trim()
            .toLowerCase()
            .replace(/\s+/g, ".");

        const nom = lastName.value
            .trim()
            .toLowerCase()
            .replace(/\s+/g, ".");

        if (prenom !== "" && nom !== "") {

            username.value = prenom + "." + nom;

        }

    }

    if (firstName && lastName) {

        firstName.addEventListener("input", generateUsername);
        lastName.addEventListener("input", generateUsername);

    }

    // ==========================
    // VALIDATION MOT DE PASSE
    // ==========================

    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirm-password");

    // ==========================
    // ENREGISTREMENT
    // ==========================

    const form = document.querySelector("form");

console.log(form);

if (form) {

    console.log("Form trouvé");

    form.addEventListener("submit", function(e){

        console.log("Submit lancé");

        e.preventDefault();

        if(password.value !== confirmPassword.value){

                alert("❌ Les mots de passe ne correspondent pas.");

                return;

            }

            let number = parseInt(localStorage.getItem("lastTeacher")) || 1;

            localStorage.setItem("lastTeacher", number + 1);

            alert("✅ Professeur enregistré avec succès !");

            form.reset();

            if(previewPhoto){

                previewPhoto.src="../assets/images/avatar.png";

            }

            generateTeacherID();

            showTab(0);

            if(progress){

                progress.style.width="20%";

            }

        });

    }

});