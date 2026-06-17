module.exports = {
  name: 'echo',
  description: 'Print text',
  execute(args, context) {
    if (args.length === 0) {
      return { output: '' };
    }

    const output = args.join(' ');
    return { output };
  }
};
