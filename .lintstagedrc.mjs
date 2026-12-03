const commands = {
  '*.{js,jsx,ts,tsx,mjs}': ['oxlint --deny-warnings', 'oxfmt --check'],
};

export default commands;
