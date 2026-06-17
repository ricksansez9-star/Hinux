module.exports = {
  name: 'uname',
  description: 'Print system information',
  execute(args, context) {
    return { output: 'Linux terminal-emulator 5.10.0 #1 SMP x86_64 GNU/Linux' };
  }
};
