module.exports = {
  name: 'cat',
  description: 'Display file contents',
  execute(args, context) {
    const { fs, currentDir } = context;

    if (args.length === 0) {
      return { error: 'cat: missing file operand' };
    }

    const target = fs.resolvePath(currentDir, args[0]);

    if (!fs.exists(target)) {
      return { error: `cat: ${args[0]}: No such file or directory` };
    }

    if (!fs.isFile(target)) {
      return { error: `cat: ${args[0]}: Is a directory` };
    }

    const content = fs.readFile(target);
    return { output: content };
  }
};
