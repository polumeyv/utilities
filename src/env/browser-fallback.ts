// Used when the bundler sets no `browser`/`development`/`production` condition: sniff for a window.
export default typeof window !== 'undefined';
