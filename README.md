<p align="center">
  <img src="icons/icon128.png" alt="Repo Status Badge icon" width="96">
</p>

<h1 align="center">Repo Status Badge</h1>

<p align="center">
  <b>See at a glance how far along a GitHub repository is.</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-24292f" alt="Version 1.0.0">
  <img src="https://img.shields.io/badge/Chrome%20%7C%20Edge-Manifest%20V3-24292f" alt="Chrome and Edge, Manifest V3">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-24292f" alt="MIT license"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Started-0969da?style=for-the-badge" alt="Started">
  <img src="https://img.shields.io/badge/In%20testing-9a6700?style=for-the-badge" alt="In testing">
  <img src="https://img.shields.io/badge/Completed-1a7f37?style=for-the-badge" alt="Completed">
  <img src="https://img.shields.io/badge/Finalised-8250df?style=for-the-badge" alt="Finalised">
</p>

<p align="center">
  <a href="#-installation">Installation</a> ·
  <a href="#-usage">Usage</a> ·
  <a href="#-troubleshooting">Troubleshooting</a> ·
  <a href="#%EF%B8%8F-roadmap">Roadmap</a> ·
  <a href="#-contributing">Contributing</a>
</p>

---

## ✨ Features
- Coloured status badge beside the repository name
- Works on the front page and on sub-pages such as Issues
- Status is set with an ordinary GitHub topic
- No account, token or server needed

## 🚦 Statuses
| Topic              | Badge      | Colour | Meaning                      |
|--------------------|------------|--------|------------------------------|
| `status-started`   | Started    | Blue   | Work has begun               |
| `status-testing`   | In testing | Amber  | Built and being tested       |
| `status-completed` | Completed  | Green  | Planned work is done         |
| `status-finalised` | Finalised  | Purple | Released, no changes planned |

## 📦 Installation
For Chrome or Edge:

1. On this page, click **Code > Download ZIP** and unzip it.
2. Open `chrome://extensions` or `edge://extensions`.
3. Turn on **Developer mode**.
4. Click **Load unpacked** and choose the folder that contains `manifest.json`.

## 🚀 Usage
1. Open your repository's main page.
2. Click the gear next to **About**.
3. Add one status topic and save.
4. Reload the page.

When the status changes, remove the old topic and add the new one. If a
repository has several status topics, the most advanced one is shown.

## 🗂️ Project structure
| File            | Purpose                                  |
|-----------------|------------------------------------------|
| `manifest.json` | Tells the browser what to load and where |
| `content.js`    | Finds the status and draws the badge     |
| `badge.css`     | Badge appearance                         |
| `icons/`        | Extension icons                          |
| `CHANGELOG.md`  | Version history                          |

## 🔒 Privacy
No tracking and no stored data. The extension only makes requests to github.com.

## 🛠️ Troubleshooting
- **No badge:** check the topic's spelling, then reload the page.
- **Changed the code:** reload the extension on the extensions page, then refresh GitHub.
- **Others can't see the badge:** they need to install the extension too.

## 🗺️ Roadmap
| Plan                     | Status    |
|--------------------------|-----------|
| Chrome and Edge          | Available |
| Firefox                  | Planned   |
| More browsers            | Planned   |
| More browser extensions  | Planned   |

## 🤝 Contributing
Ideas and fixes are welcome. See the [contributing guide](contributing.md).

## 📄 License
Released under the [MIT License](LICENSE).
