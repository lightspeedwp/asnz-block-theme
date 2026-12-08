/**
 * ESLint flat config for the ASNZ block theme.
 *
 * Extends the default `@wordpress/scripts` config with environment-specific
 * settings for the theme's own JavaScript.
 */
import wpConfig from '@wordpress/scripts/config/eslint.config.cjs';
import globals from 'globals';

export default [
	...wpConfig,
	{
		// Theme front-end and editor scripts run in the browser.
		files: [ 'assets/js/**/*.js' ],
		languageOptions: {
			globals: { ...globals.browser },
		},
	},
	{
		// Node-based tooling: the theme CLI and per-block webpack configs.
		files: [
			'theme-utils.mjs',
			'*.config.js',
			'blocks/**/webpack.config.js',
		],
		languageOptions: {
			globals: { ...globals.node },
		},
	},
	{
		// Block editor scripts import the WordPress-provided packages that the
		// editor exposes as runtime globals; they are never bundled from npm.
		files: [ 'blocks/**/index.js' ],
		settings: {
			'import/core-modules': [
				'@wordpress/blocks',
				'@wordpress/server-side-render',
			],
		},
	},
	{
		// theme-utils.mjs is a CLI: console output is its user interface.
		files: [ 'theme-utils.mjs' ],
		rules: {
			'no-console': 'off',
		},
	},
];
