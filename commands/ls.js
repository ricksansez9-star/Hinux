module.exports = {
  name: 'ls',
  description: 'List directory contents',
  execute(args, context) {
    const { fs, currentDir } = context;
    const target = args[0] ? fs.resolvePath(currentDir, args[0]) : currentDir;

    if (!fs.exists(target)) {
      return { error: `ls: cannot access '${args[0]}': No such file or directory` };
    }

    if (!fs.isDirectory(target)) {
      return { error: `ls: '${args[0]}': Not a directory` };
    }

    const contents = fs.listDir(target);
    if (!contents || contents.length === 0) {
      return { output: '' };
    }

    const output = contents
      .map(item => {
        const suffix = item.type === 'dir' ? '/' : '';
        return item.name + suffix;
      })
      .join('\n');

    return { output };
  }
};
