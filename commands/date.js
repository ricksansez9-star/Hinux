module.exports = {
  name: 'date',
  description: 'Print current date and time',
  execute(args, context) {
    return { output: new Date().toString() };
  }
};
