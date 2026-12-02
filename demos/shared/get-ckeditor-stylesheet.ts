import { once } from '@ckeditor/ckeditor5-integrations-common';
import ckeditorStyles from 'ckeditor5/ckeditor5.css?inline';

/**
 * Returns the editor styles as a constructed stylesheet, built once and shared by every shadow root that adopts it.
 */
export const getCKEditorStyleSheet = once( (): CSSStyleSheet => {
	const styleSheet = new CSSStyleSheet();

	styleSheet.replaceSync( ckeditorStyles );

	return styleSheet;
} );
