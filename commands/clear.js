module.exports = {
  name: 'clear',
  description: 'Clear the terminal screen',
  execute(args, context) {
    return { output: '', clear: true };
  }
};
