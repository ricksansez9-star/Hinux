module.exports = {
  name: 'exit',
  description: 'Exit the terminal',
  execute(args, context) {
    return { output: 'Goodbye!', exit: true };
  }
};
