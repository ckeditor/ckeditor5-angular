/**
 * @license Copyright (c) 2003-2026, CKSource Holding sp. z o.o. All rights reserved.
 * For licensing, see LICENSE.md or https://ckeditor.com/legal/ckeditor-licensing-options
 */

import { afterEach, describe, expect, it, vi } from 'vitest';

import { getLicenseKey } from './get-license-key';

describe( 'getLicenseKey()', () => {
	afterEach( () => {
		vi.unstubAllGlobals();
	} );

	it( 'returns GPL when the global license key is missing', () => {
		vi.stubGlobal( 'CKEDITOR_GLOBAL_LICENSE_KEY', undefined );

		expect( getLicenseKey() ).toBe( 'GPL' );
	} );

	it( 'returns the global license key when it is defined', () => {
		vi.stubGlobal( 'CKEDITOR_GLOBAL_LICENSE_KEY', 'foo' );

		expect( getLicenseKey() ).toBe( 'foo' );
	} );
} );
