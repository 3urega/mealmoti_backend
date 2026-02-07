/* eslint-disable camelcase */
const common = [
	'--require-module ts-node/register', // Load TypeScript module
	'--require-module tsconfig-paths/register' // Load path aliases from tsconfig.json
];

const backoffice_backend = [
	...common,
	'test/app/backoffice/backend/features/**/*.feature',
	'--require test/app/backoffice/backend/features/step_definitions/*.steps.ts',
	'--format progress',
	'--format summary',
	'--exit',
	'--force-exit'
].join(' ');

module.exports = {
	backoffice_backend
};
