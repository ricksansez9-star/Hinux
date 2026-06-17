module.exports = {
  name: 'mkdir',
  description: 'Create a directory',
  execute(args, context) {
    const { fs, currentDir } = context;

    if (args.length === 0) {
      return { error: 'mkdir: missing operand' };
    }

    const target = fs.resolvePath(currentDir, args[0]);

    if (fs.exists(target)) {
      return { error: `mkdir: cannot create directory '${args[0]}': File exists` };
    }

    fs.mkdir(target);
    return { output: '' };
  }
};
