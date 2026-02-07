module.exports = {
	preset: 'ts-jest',
	testEnvironment: 'node',
	cacheDirectory: '.tmp/jestCache',
	moduleFileExtensions: ['js', 'json', 'ts'],
	rootDir: '.',
	testMatch: [
		'<rootDir>/src/**/*.spec.ts',
		'<rootDir>/test/context/**/*.test.ts'
	],
  transform: {
    '^.+\\.(t|j)s$': 'ts-jest'
  },
  collectCoverageFrom: [
		'src/**/*.(t|j)s',
		'!src/**/*.spec.ts',
		'!src/**/*.interface.ts',
		'!src/**/*.dto.ts'
	],
	coverageDirectory: 'coverage',
	moduleNameMapper: {
		'^@Shared/(.*)$': '<rootDir>/src/context/shared/$1',
		'^@Backoffice/(.*)$': '<rootDir>/src/context/backoffice/$1',
		'^@Webapp/(.*)$': '<rootDir>/src/context/webapp/$1'
	}
};
