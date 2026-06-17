# Linux Terminal Emulator

A fully functional Linux terminal emulator built in pure JavaScript/Node.js with modular command architecture.

## Project Structure

```
linux-terminal/
├── terminal.js          # Main entry point (REPL & command router)
├── filesystem.js        # Virtual filesystem abstraction
├── package.json         # Project configuration
├── commands/            # Individual command modules
│   ├── ls.js           # List directory contents
│   ├── cd.js           # Change directory
│   ├── pwd.js          # Print working directory
│   ├── cat.js          # Display file contents
│   ├── echo.js         # Print text
│   ├── mkdir.js        # Create directory
│   ├── touch.js        # Create empty file
│   ├── rm.js           # Remove file
│   ├── whoami.js       # Print current user
│   ├── date.js         # Print date/time
│   ├── uname.js        # Print system info
│   ├── history.js      # Show command history
│   ├── clear.js        # Clear screen
│   ├── help.js         # Display help
│   └── exit.js         # Exit terminal
└── README.md           # This file
```

## How It Works

1. **terminal.js** is the main entry point that:
   - Loads all command modules from the `commands/` directory
   - Creates a virtual filesystem
   - Manages the REPL (Read-Eval-Print-Loop)
   - Routes commands to their respective handlers

2. **filesystem.js** provides a virtual filesystem with:
   - In-memory file storage
   - Directory navigation
   - File read/write operations
   - Path normalization and resolution

3. **Each command** is a separate module that exports:
   - `name`: Command identifier
   - `description`: Help text
   - `execute(args, context)`: Function that executes the command

## Installation

```bash
# Clone or download the project
cd linux-terminal

# No additional dependencies needed! Built-in Node.js modules only
```

## Usage

```bash
# Run the terminal
node terminal.js

# Or make it executable
chmod +x terminal.js
./terminal.js
```

## Available Commands

| Command | Description |
|---------|-------------|
| `ls [path]` | List directory contents |
| `cd [path]` | Change directory (use `.`, `..`, `~`, or absolute paths) |
| `pwd` | Print working directory |
| `mkdir [name]` | Create a directory |
| `touch [file]` | Create an empty file |
| `cat [file]` | Display file contents |
| `rm [file]` | Remove a file |
| `echo [text]` | Print text |
| `whoami` | Print current user |
| `date` | Print current date/time |
| `uname` | Print system information |
| `history` | Show command history |
| `clear` | Clear the terminal screen |
| `help` | Display help information |
| `exit` | Exit the terminal |

## Adding a New Command

1. Create a new file in the `commands/` directory (e.g., `commands/newcmd.js`)
2. Export the command module:

```javascript
module.exports = {
  name: 'newcmd',
  description: 'Description of what the command does',
  execute(args, context) {
    const { fs, currentDir, username, hostname, history, commands } = context;
    
    // Your command logic here
    
    return {
      output: 'Command output',
      error: null,
      changeDir: null,  // If command changes directory
      clear: false,     // If command clears screen
      exit: false       // If command exits terminal
    };
  }
};
```

3. The command will be automatically loaded when terminal.js starts

## Context Object

Commands receive a `context` object with:
- `fs`: FileSystem instance for file operations
- `currentDir`: Current working directory
- `username`: Current username
- `hostname`: Hostname
- `history`: Array of executed commands
- `commands`: All available commands

## Return Values

Commands should return an object with:
- `output`: Text to display to user (optional)
- `error`: Error message if something went wrong (optional)
- `changeDir`: New directory path if command changes dir (optional)
- `clear`: Boolean to clear screen (optional)
- `exit`: Boolean to exit terminal (optional)

## Example: Creating a Custom Command

Create `commands/greet.js`:

```javascript
module.exports = {
  name: 'greet',
  description: 'Greet the user',
  execute(args, context) {
    const name = args[0] || 'World';
    return { output: `Hello, ${name}!` };
  }
};
```

Now you can use it:
```
user@linux:~$ greet Alice
Hello, Alice!
```

## Features

✅ Virtual filesystem with directories and files
✅ Path resolution (absolute, relative, `~`, `.`, `..`)
✅ Command history
✅ Error handling and validation
✅ Modular command architecture
✅ No external dependencies
✅ Easy to extend with new commands

## License

MIT
