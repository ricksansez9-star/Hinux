module.exports = {
  name: 'cd',
  description: 'Change directory',
  execute(args, context) {
    const { fs, currentDir } = context;
    const target = args[0] || '/home/user';
    const newDir = fs.resolvePath(currentDir, target);

    if (!fs.exists(newDir)) {
      return { error: `cd: ${target}: No such file or directory` };
    }

    if (!fs.isDirectory(newDir)) {
      return { error: `cd: ${target}: Not a directory` };
    }

    return { output: '', changeDir: newDir };
  }
};
