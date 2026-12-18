export function formatConfigText(value) {
    return typeof value === "string"
        ? value.replace(/\\n/g, "\n")
        : value;
}