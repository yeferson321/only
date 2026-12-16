import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: "oly",
		compatibilityDate: "2026-12-08",
		env: {
			ASSETS: bindings.kv(),
		},
	},
});
