import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CKEditorModule } from 'src/ckeditor';
import { CKEditorStylesModule } from '../shared/ckeditor-styles.module';
import { ContextDemoComponent } from './context-demo';

@NgModule( {
	declarations: [
		ContextDemoComponent
	],
	imports: [
		CommonModule,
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
