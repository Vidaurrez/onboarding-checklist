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
    document.documentElement.lang = language;
}

function updateTitle() {
    if (department.value) {
        title.textContent = texts[language].checklistTitle.replace("{department}", department.selectedOptions[0].text);
    }
}



const department = document.getElementById("department");
const section = document.getElementById("checklist_section");
const title = document.getElementById("checklist_title");
const departmentTasks = document.getElementById("department_tasks");
const completionTasks = document.getElementById("completion_tasks");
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
    label.htmlFor = "task_" + id;
    label.dataset.i18n = id;

    row.appendChild(input);
    row.appendChild(label);

    return row;
}

applyLanguage();