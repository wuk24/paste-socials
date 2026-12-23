# Paste Socials

Instantly copies LinkedIn and GitHub profile URLs to the keyboard for easy pasting on Chromium browsers. 

## Installation & Usage

1. Clone or download the repository.

2. Create a file titled `hidden.js` in the `paste-socials` directory with the following contents, filled in as instructed:
```
const linkedin_url = YOUR_LINKEDIN_URL;
const github_url = YOUR_GITHUB_URL;
export default {
  linkedin_url,
  github_url
};
```

3. Visit your browser's extension page (eg `chrome://extensions`, `edge://extensions`), enable `Developer Mode`, click `Load unpacked`, and select the `paste_socials` directory from your system. If installed correctly the extension will appear in the extensions bar or list.

4. To use, open the extension and click the buttons to copy the link you desire! :)