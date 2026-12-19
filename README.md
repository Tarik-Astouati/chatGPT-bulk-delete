# ChatGPT Bulk Delete

A lightweight, open-source browser extension (Manifest V3) for **Brave**, **Chrome**, and other Chromium-based browsers that lets you select and delete multiple ChatGPT conversations at once.

## Features
* **Multi-select checkboxes:** Adds a checkbox next to each conversation in the ChatGPT sidebar.
* **Select All / Deselect All:** Toggle all visible conversations with a single click.
* **Automated batch deletion:** Automatically triggers the delete menu and confirmation dialog for every selected thread.
* **100% local & private:** Zero tracking, no external servers, and no third-party dependencies—just vanilla JavaScript running locally on `chatgpt.com`.

## Installation (Brave / Chrome / Edge)
1. Download or clone this repository (`Code > Download ZIP` and extract the folder).
2. Open your browser's extensions page:
   * **Brave:** `brave://extensions`
   * **Chrome:** `chrome://extensions`
   * **Edge:** `edge://extensions`
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the extracted folder.
5. Open or refresh [chatgpt.com](https://chatgpt.com) — a floating **Sélectionner** button will appear in the bottom-right corner.

## Usage
1. Click **Sélectionner** in the bottom-right corner of the ChatGPT interface.
2. Check the conversations you want to remove (or click **Tout cocher** to select all visible ones).
3. Click **Supprimer** and confirm the prompt.

## Disclaimer
OpenAI frequently updates the ChatGPT web interface. If an update breaks the selector or auto-delete flow, feel free to open an issue or submit a pull request.

## License
MIT
