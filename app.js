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

    progressCount.textContent = checked.length + "/" + boxes.length;
    progressText.textContent = texts[language].progressText
        .replace("{done}", checked.length)
        .replace("{total}", boxes.length);

    progressSegments.innerHTML = "";
    for (let i = 0; i < boxes.length; i++) {
        const segment = document.createElement("div");
        segment.className = "segment";
        if (i < checked.length) {
            segment.className = "segment done";
        }
        progressSegments.appendChild(segment);
    }
}

const cpfInput = document.getElementById("cpf");

  cpfInput.addEventListener("input", () => {
    cpfInput.value = cpfInput.value
      .replace(/\D/g, "")
      .slice(0, 11)
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  });



const department = document.getElementById("department");
const section = document.getElementById("checklist_section");
const title = document.getElementById("checklist_title");
const departmentTasks = document.getElementById("department_tasks");
const completionTasks = document.getElementById("completion_tasks");
const progressText = document.getElementById("progress_text");
const progressCount = document.getElementById("progress_count");
const progressSegments = document.getElementById("progress_segments");
const STORAGE_KEY = "onboarding_state";
const fieldIds = ["name", "cpf", "department", "role", "start_date"];
const LANGUAGE_KEY = "onboarding_language";
const languageSelect = document.getElementById("language");

languageSelect.addEventListener("change", function () {
    language = languageSelect.value;
    try {
        localStorage.setItem(LANGUAGE_KEY, language);
    } catch (error) {
        // Storage is blocked: the language just won't be remembered
    }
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
    row.className = "task";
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

function saveState() {
    const state = { fields: {}, checked: [] };

    for (const id of fieldIds) {
        state.fields[id] = document.getElementById(id).value;
    }

    const checkedBoxes = section.querySelectorAll('input[type="checkbox"]:checked');
    for (const box of checkedBoxes) {
        state.checked.push(box.id);
    }

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (!saved) {
        return;
    }

    try {
        const state = JSON.parse(saved);

        for (const id of fieldIds) {
            if (state.fields[id]) {
                document.getElementById(id).value = state.fields[id];
            }
        }

        department.dispatchEvent(new Event("change"));

        for (const id of state.checked) {
            document.getElementById(id).checked = true;
        }

        updateProgress();
    } catch (error) {
        sessionStorage.removeItem(STORAGE_KEY);
    }
}

document.addEventListener("input", saveState);
document.addEventListener("change", saveState);

try {
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
    if (savedLanguage && texts[savedLanguage]) {
        language = savedLanguage;
        languageSelect.value = savedLanguage;
    }
} catch (error) {
    // Storage is blocked: keep the default language
}
applyLanguage();
loadState();