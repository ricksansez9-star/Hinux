module.exports = {
  name: 'whoami',
  description: 'Print current user',
  execute(args, context) {
    const { username } = context;
    return { output: username };
  }
};
