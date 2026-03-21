const THEME_STORAGE_KEY = "theme";
const DEFAULT_THEME = "dark";
const AVAILABLE_THEMES = new Set(["light", "dark", "red-black"]);
const THEME_LABELS = {
    light: "Claro",
    dark: "Oscuro",
    "red-black": "Rojo/Negro"
};
const themeDropdown = document.getElementById("themeDropdown");
const themeDropdownTrigger = document.getElementById("themeDropdownTrigger");
const themeDropdownMenu = document.getElementById("themeDropdownMenu");
const themeDropdownCurrentText = document.getElementById("themeDropdownCurrentText");
const themeDropdownOptions = Array.from(document.querySelectorAll(".themeDropdownOption"));

function normalizeTheme(theme) {
    return AVAILABLE_THEMES.has(theme) ? theme : DEFAULT_THEME;
}

function setDropdownOpen(isOpen) {
    if (!themeDropdown || !themeDropdownTrigger || !themeDropdownMenu) {
        return;
    }

    themeDropdown.classList.toggle("is-open", isOpen);
    themeDropdownTrigger.setAttribute("aria-expanded", String(isOpen));
    themeDropdownMenu.hidden = !isOpen;
}

function syncThemeDropdown(theme) {
    if (!themeDropdown) {
        return;
    }

    const activeLabel = THEME_LABELS[theme] || THEME_LABELS[DEFAULT_THEME];

    themeDropdown.dataset.currentTheme = theme;

    if (themeDropdownCurrentText) {
        themeDropdownCurrentText.textContent = activeLabel;
    }

    if (themeDropdownTrigger) {
        themeDropdownTrigger.setAttribute("aria-label", `Tema actual: ${activeLabel}`);
        themeDropdownTrigger.setAttribute("title", `Tema: ${activeLabel}`);
    }

    themeDropdownOptions.forEach((option) => {
        const isActive = option.dataset.themeValue === theme;
        option.classList.toggle("is-active", isActive);
        option.setAttribute("aria-pressed", String(isActive));
    });
}

function applyTheme(theme) {
    const safeTheme = normalizeTheme(theme);
    document.body.setAttribute("data-theme", safeTheme);
    syncThemeDropdown(safeTheme);

    return safeTheme;
}

function focusOptionAt(index) {
    if (!themeDropdownOptions.length) {
        return;
    }

    const safeIndex = (index + themeDropdownOptions.length) % themeDropdownOptions.length;
    themeDropdownOptions[safeIndex].focus();
}

if (themeDropdownTrigger) {
    themeDropdownTrigger.addEventListener("click", () => {
        const nextIsOpen = !themeDropdown.classList.contains("is-open");
        setDropdownOpen(nextIsOpen);

        if (nextIsOpen) {
            const activeIndex = themeDropdownOptions.findIndex((option) => option.classList.contains("is-active"));
            focusOptionAt(activeIndex >= 0 ? activeIndex : 0);
        }
    });

    themeDropdownTrigger.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            setDropdownOpen(true);

            const activeIndex = themeDropdownOptions.findIndex((option) => option.classList.contains("is-active"));
            focusOptionAt(activeIndex >= 0 ? activeIndex : 0);
        }
    });
}

themeDropdownOptions.forEach((option, index) => {
    option.addEventListener("click", () => {
        const nextTheme = applyTheme(option.dataset.themeValue);
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
        setDropdownOpen(false);
        themeDropdownTrigger?.focus();
    });

    option.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            focusOptionAt(index + 1);
        }

        if (event.key === "ArrowUp") {
            event.preventDefault();
            focusOptionAt(index - 1);
        }

        if (event.key === "Home") {
            event.preventDefault();
            focusOptionAt(0);
        }

        if (event.key === "End") {
            event.preventDefault();
            focusOptionAt(themeDropdownOptions.length - 1);
        }

        if (event.key === "Escape") {
            event.preventDefault();
            setDropdownOpen(false);
            themeDropdownTrigger?.focus();
        }
    });
});

document.addEventListener("click", (event) => {
    if (!themeDropdown || themeDropdown.contains(event.target)) {
        return;
    }

    setDropdownOpen(false);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && themeDropdown?.classList.contains("is-open")) {
        setDropdownOpen(false);
        themeDropdownTrigger?.focus();
    }
});

window.addEventListener("DOMContentLoaded", () => {
    const savedTheme = normalizeTheme(localStorage.getItem(THEME_STORAGE_KEY));
    applyTheme(savedTheme);
    setDropdownOpen(false);
});
