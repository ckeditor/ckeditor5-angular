import { Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import ckeditorStylesUrl from 'ckeditor5/ckeditor5.css?url';

/**
 * Loads the editor styles only while the demo that renders it is shown, so they never reach the shadow root demos.
 *
 * ```html
 * <app-ckeditor-styles />
 * ```
 */
@Component( {
	selector: 'app-ckeditor-styles',
	standalone: false,
	template: '<link rel="stylesheet" [href]="url">'
} )
export class CKEditorStylesComponent {
	// Angular blocks a bound `<link href>` unless the URL is marked as trusted. This one comes from the bundler.
	protected readonly url = inject( DomSanitizer ).bypassSecurityTrustResourceUrl( ckeditorStylesUrl );
}
