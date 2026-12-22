# Repo Status Badge

## Install (Chrome or Edge)
1. Unzip this folder somewhere you will keep it.
2. Open chrome://extensions (or edge://extensions).
3. Turn on Developer mode.
4. Click "Load unpacked" and choose the folder that contains manifest.json.

## Set a repository's status
On the repo's main page, click the gear next to "About", add one topic, and save:

| Topic            | Badge      |
|------------------|------------|
| status-started   | Started    |
| status-testing   | In testing |
| status-completed | Completed  |
| status-finalised | Finalised  |

When the status changes, remove the old topic and add the new one, then reload the page.

## How it works
The extension reads the repository's topics from GitHub's own pages and draws a
coloured badge beside the repository name (or in the bottom-right corner if it
cannot find the name). If a repository has several status topics, the most
advanced one is shown.

## Files
| File          | Purpose                                  |
|---------------|------------------------------------------|
| manifest.json | Tells the browser what to load and where |
| content.js    | Finds the status and draws the badge     |
| badge.css     | Badge appearance                         |
| icons/        | Extension icons                          |
| CHANGELOG.md  | Version history                          |

## Privacy
No accounts, tokens or tracking. It only makes requests to github.com.

## Troubleshooting
- **No badge:** check the topic is spelled exactly as above, then reload the page.
- **Changed the code:** click the reload icon on the extension's card, then refresh GitHub.
- **Who can see it:** only people who have installed the extension see the badge.
  The topic itself is visible to anyone who can see the repository.
