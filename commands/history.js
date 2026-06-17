module.exports = {
  name: 'history',
  description: 'Show command history',
  execute(args, context) {
    const { history } = context;
    
    if (history.length === 0) {
      return { output: '' };
    }

    const output = history
      .map((cmd, idx) => `  ${idx + 1}  ${cmd}`)
      .join('\n');

    return { output };
  }
};
