import links from "./hidden.js";
const linkedin_url = links.linkedin_url;
const github_url = links.github_url;
const status = document.getElementById("status");

function log(message, error = false) {
    status.textContent = message
    if (error) {
        console.error(message);
    } else {
        console.log(message);
    }
}

async function copy(url, label) {
    try {
        await navigator.clipboard.writeText(url);
        log(`Copied ${label}`)
    } catch (err) {
        log(`Failed to copy: ${err}`, true)
    }
}

document
    .getElementById("copy_linkedin")
    .addEventListener("click", () => copy(linkedin_url, "LinkedIn"));

document
    .getElementById("copy_github")
    .addEventListener("click", () => copy(github_url, "GitHub"));
