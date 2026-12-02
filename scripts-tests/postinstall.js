/**
 * @license Copyright (c) 2003-2026, CKSource Holding sp. z o.o. All rights reserved.
 * For licensing, see LICENSE.md or https://ckeditor.com/legal/ckeditor-licensing-options
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import path from 'node:path';

describe( 'scripts/postinstall', () => {
	const rootDirectory = process.cwd();
	let fileSystem;
	let installHusky;
	let runPostinstall;

	beforeEach( async () => {
		vi.resetModules();

		( { runPostinstall } = await import( '../scripts/postinstall.js' ) );

		fileSystem = {
			existsSync: vi.fn()
		};
		installHusky = vi.fn();
	} );

	it( 'installs husky in a git repository', () => {
		fileSystem.existsSync.mockReturnValue( true );

		runPostinstall( { fileSystem, installHusky, rootDirectory } );

		expect( installHusky ).toHaveBeenCalledTimes( 1 );
		expect( fileSystem.existsSync ).toHaveBeenCalledWith( path.join( rootDirectory, '.git' ) );
	} );

	it( 'does not install husky when the repository has no .git directory', () => {
		fileSystem.existsSync.mockReturnValue( false );

		runPostinstall( { fileSystem, installHusky, rootDirectory } );

		expect( installHusky ).not.toHaveBeenCalled();
	} );
} );
