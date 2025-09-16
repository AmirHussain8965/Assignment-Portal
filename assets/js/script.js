const batchSelect = document.getElementById("batchSelect");
const tagsContainer = document.getElementById("tagsContainer");
const subjectsContainer = document.getElementById("subjectsContainer");
const addSubjectBtn = document.getElementById("addSubjectBtn");
const addSubjectBox = document.getElementById("addSubjectBox");
const newSubjectInput = document.getElementById("newSubjectInput");
const saveSubjectBtn = document.getElementById("saveSubjectBtn");
const cancelSubjectBtn = document.getElementById("cancelSubjectBtn");

function createTag(subject, batch) {
    const tag = document.createElement("div");
    tag.className = "tag";
    tag.textContent = `${subject} - ${batch}`;

    const remove = document.createElement("span");
    remove.textContent = "×";
    remove.onclick = () => {
        tag.remove();
        const btn = [...subjectsContainer.querySelectorAll(".subject-btn")]
            .find(b => b.dataset.subject === subject && b.dataset.batch === batch);
        if (btn) {
            btn.classList.remove("active");
            btn.textContent = subject;
            delete btn.dataset.batch;
        }
    };

    tag.appendChild(remove);
    tagsContainer.appendChild(tag);
}

function subjectButtonHandler(btn) {
    btn.addEventListener("click", () => {
        const batch = batchSelect.value;
        if (!batch) {
            alert("Please select a batch first!");
            return;
        }

        const subject = btn.dataset.subject || btn.textContent.split(" - ")[0];

        if (btn.classList.contains("active")) {
            btn.classList.remove("active");
            btn.textContent = subject;
            delete btn.dataset.batch;

            [...tagsContainer.children].forEach(tag => {
                if (tag.textContent.startsWith(subject)) {
                    tag.remove();
                }
            });
        } else {
            btn.classList.add("active");
            btn.textContent = `${subject} - ${batch}`;
            btn.dataset.subject = subject;
            btn.dataset.batch = batch;

            createTag(subject, batch);
        }
    });
}

// Attach to existing subject buttons
document.querySelectorAll(".subject-btn").forEach(subjectButtonHandler);

// Show input when +Add Subject clicked
addSubjectBtn.addEventListener("click", () => {
    addSubjectBox.style.display = "flex";
    newSubjectInput.focus();
});

// Hide input on cancel
cancelSubjectBtn.addEventListener("click", () => {
    newSubjectInput.value = "";
    addSubjectBox.style.display = "none";
});

// Save new subject
saveSubjectBtn.addEventListener("click", () => {
    const subjectName = newSubjectInput.value.trim();
    if (!subjectName) {
        alert("Please enter a subject name!");
        return;
    }

    // Create new subject button
    const newBtn = document.createElement("button");
    newBtn.type = "button";
    newBtn.className = "subject-btn";
    newBtn.textContent = subjectName;
    newBtn.dataset.subject = subjectName;

    subjectsContainer.appendChild(newBtn);
    subjectButtonHandler(newBtn);

    // Reset input
    newSubjectInput.value = "";
    addSubjectBox.style.display = "flex";
});


const dropArea = document.getElementById("dropArea");
const fileInput = document.getElementById("fileInput");
const fileList = document.getElementById("fileList");
const browseLink = document.getElementById("browseLink");

// Open file input when clicking Browse
browseLink.addEventListener("click", () => fileInput.click());

// File input change
fileInput.addEventListener("change", () => {
    handleFiles(fileInput.files);
});

// Prevent default drag behaviors
["dragenter", "dragover", "dragleave", "drop"].forEach(eventName => {
    dropArea.addEventListener(eventName, e => e.preventDefault());
    dropArea.addEventListener(eventName, e => e.stopPropagation());
});

// Highlight on dragover
["dragenter", "dragover"].forEach(eventName => {
    dropArea.addEventListener(eventName, () => dropArea.classList.add("dragover"));
});

// Remove highlight
["dragleave", "drop"].forEach(eventName => {
    dropArea.addEventListener(eventName, () => dropArea.classList.remove("dragover"));
});

// Handle drop
dropArea.addEventListener("drop", e => {
    const files = e.dataTransfer.files;
    handleFiles(files);
});

function handleFiles(files) {
    fileList.innerHTML = "";
    [...files].forEach(file => {
        const li = document.createElement("li");
        li.textContent = `${file.name} (${Math.round(file.size / 1024)} KB)`;
        fileList.appendChild(li);
    });
}