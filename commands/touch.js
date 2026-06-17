module.exports = {
  name: 'touch',
  description: 'Create an empty file',
  execute(args, context) {
    const { fs, currentDir } = context;

    if (args.length === 0) {
      return { error: 'touch: missing file operand' };
    }

    const target = fs.resolvePath(currentDir, args[0]);

    if (fs.exists(target)) {
      return { error: `touch: ${args[0]}: File exists` };
    }

    fs.writeFile(target, '');
    return { output: '' };
  }
};
