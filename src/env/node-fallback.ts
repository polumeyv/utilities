// Used when the bundler sets no `node` condition: detect a Node-like runtime at runtime.
export default typeof globalThis.process?.versions?.node === 'string';
