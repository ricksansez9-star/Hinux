#!/usr/bin/env node

const readline = require('readline');
const path = require('path');
const fs = require('fs');
const FileSystem = require('./filesystem');

class Terminal {
  constructor() {
    this.fs = new FileSystem();
    this.currentDir = '/home/user';
    this.username = 'user';
    this.hostname = 'linux';
    this.history = [];
    this.commands = {};
    this.shouldExit = false;

    this.loadCommands();
    this.setupInterface();
  }

  loadCommands() {
    const commandsDir = path.join(__dirname, 'commands');
    const commandFiles = fs.readdirSync(commandsDir).filter(f => f.endsWith('.js'));

    commandFiles.forEach(file => {
      try {
        const command = require(path.join(commandsDir, file));
        this.commands[command.name] = command;
      } catch (error) {
        console.error(`Error loading command ${file}:`, error.message);
      }
    });
  }

  executeCommand(input) {
    const trimmed = input.trim();
    
    if (!trimmed) {
      return {
        output: '',
        error: null,
        prompt: this.getPrompt()
      };
    }

    this.history.push(trimmed);

    const parts = trimmed.split(' ').filter(p => p);
    const commandName = parts[0];
    const args = parts.slice(1);

    const command = this.commands[commandName];

    if (!command) {
      return {
        output: '',
        error: `Command not found: ${commandName}`,
        prompt: this.getPrompt()
      };
    }

    const context = {
      fs: this.fs,
      currentDir: this.currentDir,
      username: this.username,
      hostname: this.hostname,
      history: this.history,
      commands: this.commands
    };

    try {
      const result = command.execute(args, context);

      if (result.changeDir) {
        this.currentDir = result.changeDir;
      }

      if (result.exit) {
        this.shouldExit = true;
      }

      return {
        output: result.output || '',
        error: result.error || null,
        clear: result.clear || false,
        exit: result.exit || false,
        prompt: this.getPrompt()
      };
    } catch (error) {
      return {
        output: '',
        error: `Error executing command: ${error.message}`,
        prompt: this.getPrompt()
      };
    }
  }

  getPrompt() {
    const displayDir = this.currentDir === '/' ? '/' : this.currentDir.replace(/^\/home\/user/, '~');
    return `${this.username}@${this.hostname}:${displayDir}$ `;
  }

  getState() {
    return {
      currentDir: this.currentDir,
      username: this.username,
      hostname: this.hostname,
      history: this.history,
      prompt: this.getPrompt()
    };
  }

  reset() {
    this.fs = new FileSystem();
    this.currentDir = '/home/user';
    this.history = [];
    this.shouldExit = false;
  }

  startInteractive() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      historySize: 100
    });

    console.log('Welcome to Linux Terminal Emulator');
    console.log(`Type 'help' for available commands\n`);
    
    this.promptLine();
  }

  promptLine() {
    this.rl.question(this.getPrompt(), (input) => {
      if (this.shouldExit) {
        this.rl.close();
        process.exit(0);
      }

      const result = this.executeCommand(input);
      
      if (result.output) {
        console.log(result.output);
      }
      if (result.error) {
        console.error(result.error);
      }
      if (result.clear) {
        console.clear();
      }

      this.promptLine();
    });
  }
}

module.exports = Terminal;

// Run as CLI if executed directly
if (require.main === module) {
  const terminal = new Terminal();
  terminal.startInteractive();
}