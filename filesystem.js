class FileSystem {
  constructor() {
    this.files = new Map();
    this.initializeFS();
  }

  initializeFS() {
    // Create directory structure
    this.mkdir('/');
    this.mkdir('/home');
    this.mkdir('/home/user');
    this.mkdir('/tmp');
    this.mkdir('/etc');
    this.mkdir('/var');
    this.mkdir('/usr');
    this.mkdir('/usr/bin');

    // Create initial files
    this.writeFile('/home/user/.bashrc', '# Bash configuration file\nexport PS1="user@linux:~$ "');
    this.writeFile('/etc/hostname', 'linux');
    this.writeFile('/home/user/README.txt', 'Welcome to the Linux Terminal Emulator!\nExplore the filesystem and try different commands.');
    this.writeFile('/usr/bin/commands.txt', 'Available commands: ls, cd, pwd, cat, echo, mkdir, touch, rm, clear, whoami, date, help, exit, uname, history');
  }

  isDirectory(path) {
    const entry = this.files.get(this.normalize(path));
    return entry && entry.type === 'dir';
  }

  isFile(path) {
    const entry = this.files.get(this.normalize(path));
    return entry && entry.type === 'file';
  }

  exists(path) {
    return this.files.has(this.normalize(path));
  }

  mkdir(path) {
    const normalized = this.normalize(path);
    if (this.files.has(normalized)) {
      return false;
    }
    this.files.set(normalized, { type: 'dir', contents: [] });
    return true;
  }

  writeFile(path, content) {
    const normalized = this.normalize(path);
    this.files.set(normalized, { type: 'file', content });
    return true;
  }

  readFile(path) {
    const normalized = this.normalize(path);
    const entry = this.files.get(normalized);
    if (!entry || entry.type !== 'file') {
      return null;
    }
    return entry.content;
  }

  listDir(path) {
    const normalized = this.normalize(path);
    const entry = this.files.get(normalized);
    if (!entry || entry.type !== 'dir') {
      return null;
    }
    
    const files = [];
    this.files.forEach((value, key) => {
      const parent = this.getParent(key);
      if (parent === normalized && key !== normalized) {
        files.push({
          name: this.getName(key),
          type: value.type
        });
      }
    });
    
    return files.sort((a, b) => a.name.localeCompare(b.name));
  }

  deleteFile(path) {
    const normalized = this.normalize(path);
    const entry = this.files.get(normalized);
    if (!entry || entry.type !== 'file') {
      return false;
    }
    this.files.delete(normalized);
    return true;
  }

  normalize(path) {
    if (path === '' || path === '.') return '.';
    if (path === '~') path = '/home/user';
    if (path.startsWith('~/')) path = '/home/user' + path.slice(1);
    
    if (!path.startsWith('/')) {
      return path;
    }

    const parts = path.split('/').filter(p => p);
    return parts.length === 0 ? '/' : '/' + parts.join('/');
  }

  resolvePath(currentDir, path) {
    if (path === '.') return currentDir;
    if (path === '..') {
      const normalized = this.normalize(currentDir);
      if (normalized === '/') return '/';
      const parts = normalized.split('/').filter(p => p);
      return parts.length === 1 ? '/' : '/' + parts.slice(0, -1).join('/');
    }
    if (path === '~') return '/home/user';
    if (path.startsWith('~/')) return '/home/user' + path.slice(1);
    if (path.startsWith('/')) return this.normalize(path);
    
    const combined = currentDir === '/' ? '/' + path : currentDir + '/' + path;
    return this.normalize(combined);
  }

  getParent(path) {
    const normalized = this.normalize(path);
    if (normalized === '/') return '/';
    const parts = normalized.split('/').filter(p => p);
    return parts.length === 1 ? '/' : '/' + parts.slice(0, -1).join('/');
  }

  getName(path) {
    const normalized = this.normalize(path);
    const parts = normalized.split('/').filter(p => p);
    return parts.length === 0 ? '/' : parts[parts.length - 1];
  }
}

module.exports = FileSystem;
