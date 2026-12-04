import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CKEditorModule } from 'src/ckeditor';
import { CKEditorStylesModule } from '../shared/ckeditor-styles.module';
import { ContextDemoComponent } from './context-demo';

@NgModule( {
	declarations: [
		ContextDemoComponent
	],
	imports: [
		CKEditorModule,
		CKEditorStylesModule,
		RouterModule.forChild( [
			{
				path: '',
				component: ContextDemoComponent
			}
		] )
	]
} )
export class ContextDemoModule {}
