#!/usr/bin/env node

import https from 'https';

// --- ANSI Escape Codes for Colors ---
const colors = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
  red: "\x1b[31m"
};

// 1. Extract the username argument
const username = process.argv[2];

if (!username) {
  console.error(`${colors.red}${colors.bold}Error: Please provide a GitHub username.${colors.reset}`);
  console.log(`Usage: ${colors.yellow}github-activity <username>${colors.reset}`);
  process.exit(1);
}

console.log(`${colors.cyan}Fetching activity for user: ${colors.bold}${username}${colors.reset}...\n`);

// 2. Define the fetching logic
function fetchGitHubActivity(user) {
  const url = `https://api.github.com/users/${user}/events`;
  
  const options = {
    headers: {
      'User-Agent': 'node.js-cli-app'
    }
  };

  https.get(url, options, (res) => {
    if (res.statusCode === 404) {
      console.error(`${colors.red}Error: User '${user}' not found.${colors.reset}`);
      return;
    }
    if (res.statusCode !== 200) {
      console.error(`${colors.red}Error: Failed to fetch data (Status Code: ${res.statusCode})${colors.reset}`);
      return;
    }

    let data = '';

    res.on('data', (chunk) => {
      data += chunk;
    });

    res.on('end', () => {
      try {
        const events = JSON.parse(data);
        displayActivity(events);
      } catch (error) {
        console.error(`${colors.red}Error: Failed to parse JSON response.${colors.reset}`);
      }
    });

  }).on('error', (err) => {
    console.error(`${colors.red}Network Error: ${err.message}${colors.reset}`);
  });
}

// 3. Define the display logic
function displayActivity(events) {
  if (!Array.isArray(events) || events.length === 0) {
    console.log(`${colors.yellow}No recent public activity found for this user.${colors.reset}`);
    return;
  }

  console.log(`${colors.bold}${colors.magenta}=== Recent Activity ===${colors.reset}`);
  
  events.slice(0, 10).forEach(event => {
    // Highlight the repository name in Cyan
    const repo = `${colors.cyan}${event.repo.name}${colors.reset}`;
    
    switch (event.type) {
      case 'PushEvent':
        const commitCount = event.payload.commits ? event.payload.commits.length : 1;
        console.log(`🚀 ${colors.green}Pushed ${commitCount} commit(s)${colors.reset} to ${repo}`);
        break;
      case 'IssuesEvent':
        const action = event.payload.action.charAt(0).toUpperCase() + event.payload.action.slice(1);
        console.log(`🐛 ${colors.yellow}${action} an issue${colors.reset} in ${repo}`);
        break;
      case 'WatchEvent':
        console.log(`⭐ ${colors.yellow}Starred${colors.reset} ${repo}`);
        break;
      case 'CreateEvent':
        console.log(`📦 ${colors.green}Created ${event.payload.ref_type}${colors.reset} in ${repo}`);
        break;
      case 'PullRequestEvent':
        const prAction = event.payload.action.charAt(0).toUpperCase() + event.payload.action.slice(1);
        console.log(`🔄 ${colors.magenta}${prAction} a pull request${colors.reset} in ${repo}`);
        break;
      default:
        const cleanType = event.type.replace('Event', '');
        console.log(`🔔 ${colors.bold}${cleanType}${colors.reset} in ${repo}`);
        break;
    }
  });
  console.log(); // Add a blank line at the end for clean spacing
}

// 4. Execute
fetchGitHubActivity(username);