module.exports = {
  name: 'rm',
  description: 'Remove a file',
  execute(args, context) {
    const { fs, currentDir } = context;

    if (args.length === 0) {
      return { error: 'rm: missing operand' };
    }

    const target = fs.resolvePath(currentDir, args[0]);

    if (!fs.exists(target)) {
      return { error: `rm: cannot remove '${args[0]}': No such file or directory` };
    }

    if (fs.isDirectory(target)) {
      return { error: `rm: cannot remove '${args[0]}': Is a directory` };
    }

    fs.deleteFile(target);
    return { output: '' };
  }
};
