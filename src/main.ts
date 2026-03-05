import "./style.scss";
// import { setupCounter } from "./counter.ts";

// setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
const bases: Record<string, string> = {
    blackTea: "#8B4513",
    greenTea: "#C8E6C9",
    coffee: "#6F4E37",
};

const creamers: Record<string, string> = {
    milk: "AliceBlue",
    cream: "#F5F5DC",
    half: "#FFFACD",
};

const syrups: Record<string, string> = {
    vanilla: "#FFEFD5",
    caramel: "#DAA520",
    hazelnut: "#6B4423",
};

function applyTemperature(input: HTMLInputElement): void {
    const container = document.getElementById(
        "condensation",
    ) as HTMLDivElement | null;
    if (!container) return;

    const children = container.children;

    for (let i = 0; i < children.length; i++) {
        const child = children[i] as HTMLElement;

        if (input.value === "hot") {
            child.className = "stream";
        } else {
            child.className = "flake";
        }
    }
}

function applyBase(input: HTMLInputElement): void {
    const baseElements = document.getElementsByClassName("base");

    if (baseElements.length === 0) return;

    const baseDiv = baseElements[0] as HTMLDivElement;

    const color = bases[input.value];
    if (!color) return;

    baseDiv.style.backgroundColor = color;
}

function applyCream(input: HTMLInputElement): void {
    const creamElements = document.getElementsByClassName("foam");

    if (creamElements.length === 0) return;

    const color = creamers[input.value];
    if (!color) return;
    for (let i = 0; i < creamElements.length; i++) {
        const element = creamElements[i] as HTMLDivElement;
        element.style.backgroundColor = color;
    }
}

function applySyrup(input: HTMLInputElement): void {
    const color = syrups[input.value];
    const syrupLayer = document.querySelector('.syrup') as HTMLElement;

    syrupLayer.style.setProperty('--syrup-color', color);
}

function setupSyrupListeners(): void {
    const radios = document.querySelectorAll('input[name="syrup"]');

    radios.forEach(radio => {
        radio.addEventListener("change", () => {
            applySyrup(radio as HTMLInputElement);
        });

        if ((radio as HTMLInputElement).checked)
            applySyrup(radio as HTMLInputElement);
    });
}

setupSyrupListeners();

function setupCreamListeners(): void {
    const radios = document.querySelectorAll('input[name="cream"]');

    radios.forEach(radio => {
        radio.addEventListener("change", () => {
            applyCream(radio as HTMLInputElement);
        });

        if ((radio as HTMLInputElement).checked)
            applyCream(radio as HTMLInputElement);
    });
}

setupCreamListeners();

function setupTemperatureListeners(): void {
    const radios = document.querySelectorAll('input[name="temperature"]');

    radios.forEach(radio => {
        radio.addEventListener("change", () => {
            applyTemperature(radio as HTMLInputElement);
        });

        if ((radio as HTMLInputElement).checked)
            applyTemperature(radio as HTMLInputElement);
    });
}

setupTemperatureListeners();

function setupBaseListeners(): void {
    const radios = document.querySelectorAll('input[name="base"]');

    radios.forEach(radio => {
        radio.addEventListener("change", () => {
            applyBase(radio as HTMLInputElement);
        });

        if ((radio as HTMLInputElement).checked)
            applyBase(radio as HTMLInputElement);
    });
}

setupBaseListeners();
