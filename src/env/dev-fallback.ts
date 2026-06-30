// Used when the bundler sets no `development`/`production` condition (plain Node, some test
// runners): treat anything but a `prod*` NODE_ENV as development, matching esm-env's behaviour.
const nodeEnv = globalThis.process?.env?.NODE_ENV;
export default nodeEnv !== undefined && !nodeEnv.toLowerCase().startsWith('prod');
