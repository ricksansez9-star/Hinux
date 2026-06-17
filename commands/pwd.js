module.exports = {
  name: 'pwd',
  description: 'Print working directory',
  execute(args, context) {
    const { currentDir } = context;
    const displayDir = currentDir === '/' ? '/' : currentDir;
    return { output: displayDir };
  }
};
