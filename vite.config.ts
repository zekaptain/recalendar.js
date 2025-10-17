import path from 'path';

import { purgeCSSPlugin } from '@fullhuman/postcss-purgecss';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import i18nextLoader from 'vite-plugin-i18next-loader';

export default defineConfig( {
	// 👇️ set this
	// server: {
	// 	port: 4000,
	// 	origin: 'http://localhost:4000',
	// 	strictPort: true
	// },
	build: {
		rollupOptions: {
			input: {
				app: './create.html',
			},
		},
	},
	plugins: [
		i18nextLoader( { paths: [ './src/locales' ], namespaceResolution: 'basename' } ),
		react(),
		{
			name: 'virtual-i18next-loader-plugin',
			resolveId( id ) {
				if ( id === 'virtual:i18next-loader' ) {
					return '\0virtual:i18next-loader'; // Prefix with \0 to mark as virtual
				}
			},
			load( id ) {
				if ( id === '\0virtual:i18next-loader' ) {
					const resources = {};
					return `export default ${JSON.stringify( resources )};`;
				}
			},
		},
	],
	resolve: {
		alias: {
			'~': path.resolve( __dirname, 'src' ),
		},
	},
	worker: {
		format: 'es',
		plugins: () => [
			i18nextLoader( { paths: [ './src/locales' ], namespaceResolution: 'basename' } ),
			react(),
		],
	},
	css: {
		postcss: {
			plugins: [
				purgeCSSPlugin( {
					content: [
						'./index.html',
						'./src/**/*.{vue,js,ts}',
					],
					variables: true,
					safelist: {
						// Keep leaflet classes
						standard: [ /leaflet-/ ],
					},
				} ),
			],
		},
	},
} );
