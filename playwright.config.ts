/**
 * @license Copyright (c) 2003-2026, CKSource Holding sp. z o.o. All rights reserved.
 * For licensing, see LICENSE.md or https://ckeditor.com/legal/ckeditor-licensing-options
 */

import { defineConfig } from '@playwright/test';

const baseURL = 'http://localhost:5173';

export default defineConfig( {
	testDir: './e2e',
	forbidOnly: !!process.env.CI,
	reporter: process.env.CI ? 'list' : 'line',
	use: {
		baseURL,
		channel: 'chrome'
	},
	webServer: {
		command: 'pnpm run dev',
		url: baseURL,
		reuseExistingServer: !process.env.CI
	}
} );
