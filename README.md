# GitHub Activity CLI 

**🔗 Project Page URL:** [https://github.com/Zahid9985/github-activity-cli](https://github.com/Zahid9985/github-activity-cli)

A sleek, fast command-line interface (CLI) tool to fetch and display the recent public activity of any GitHub user right in your terminal. 

Built entirely from scratch using **native Node.js modules**—no external libraries or dependencies were used!

## ✨ Features

- **Real-time Data:** Fetches the latest events from the official GitHub API.
- **Zero Dependencies:** Uses only Node.js built-in modules (`https`, `process`).
- **Beautiful Output:** Features ANSI terminal colors and emojis for easy readability.
- **Global Command:** Runs cleanly from anywhere in your terminal.
- **Error Handling:** Gracefully handles invalid usernames, empty activity, and network errors.

## 🛠️ Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

## 🚀 Installation & Setup

1. **Clone or create the project directory:**
   Navigate to the folder where you saved the project (`github-activity-cli`).

2. **Register the global command:**
   To make the `github-activity` command available everywhere on your system, run:
```bash
   npm link

   ## 🏆 Challenge Source

This project was built following the project requirements from the backend learning track on [roadmap.sh](https://roadmap.sh/projects/github-user-activity).