module.exports = {
  name: 'help',
  description: 'Display help information',
  execute(args, context) {
    const { commands } = context;
    
    const output = [
      'Available commands:',
      '',
      ...Object.values(commands).map(cmd => `  ${cmd.name.padEnd(10)} - ${cmd.description}`),
      '',
      'Type "help [command]" for more information about a command.'
    ].join('\n');

    return { output };
  }
};
