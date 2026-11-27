let language = "en";

function applyLanguage() {
    const elements = document.querySelectorAll("[data-i18n]");
    for (const element of elements) {
        element.textContent = texts[language][element.dataset.i18n];
    }

    const placeholders = document.querySelectorAll("[data-i18n-placeholder]");
    for (const element of placeholders) {
        element.placeholder = texts[language][element.dataset.i18nPlaceholder];
    }
    updateTitle();
    updateProgress();
    document.documentElement.lang = language;
}

function updateTitle() {
    if (department.value) {
        title.textContent = texts[language].checklistTitle.replace("{department}", department.selectedOptions[0].text);
    }
}

function updateProgress() {
    const boxes = section.querySelectorAll('input[type="checkbox"]');
    const checked = section.querySelectorAll('input[type="checkbox"]:checked');

    if (boxes.length === 0) {
        return;
    }

    progressBar.max = boxes.length;
    progressBar.value = checked.length;
    progressText.textContent = texts[language].progressText
        .replace("{done}", checked.length)
        .replace("{total}", boxes.length);
}



const department = document.getElementById("department");
const section = document.getElementById("checklist_section");
const title = document.getElementById("checklist_title");
const departmentTasks = document.getElementById("department_tasks");
const completionTasks = document.getElementById("completion_tasks");
const progressText = document.getElementById("progress_text");
const progressBar = document.getElementById("progress_bar");
const languageSelect = document.getElementById("language");

languageSelect.addEventListener("change", function () {
    language = languageSelect.value;
    applyLanguage();
});

department.addEventListener("change", function () {
    const list = checklists[department.value];

    if (list) {
        fillList(departmentTasks, list);
        fillList(completionTasks, completion);
        section.hidden = false;
        applyLanguage();
    } else {
        section.hidden = true;
    }

});

function fillList(target, ids) {
    target.innerHTML = "";
    for (const id of ids) {
        target.appendChild(createRow(id));
    }
}

function createRow(id) {
    const row = document.createElement("div");
    const input = document.createElement("input");
    const label = document.createElement("label");

    input.type = "checkbox";
    input.id = "task_" + id;
    input.addEventListener("change", updateProgress);
    label.htmlFor = "task_" + id;
    label.dataset.i18n = id;

    row.appendChild(input);
    row.appendChild(label);

    return row;
}

applyLanguage();