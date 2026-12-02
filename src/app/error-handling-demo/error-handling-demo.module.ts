import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CKEditorModule } from 'src/ckeditor';
import { CKEditorStylesModule } from '../shared/ckeditor-styles.module';
import { ErrorHandlingDemoComponent } from './error-handling-demo';

@NgModule( {
	declarations: [
		ErrorHandlingDemoComponent
	],
	imports: [
		CommonModule,
		CKEditorModule,
		CKEditorStylesModule,
		RouterModule.forChild( [
			{
				path: '',
				component: ErrorHandlingDemoComponent
			}
		] )
	]
} )
export class ErrorHandlingDemoModule {}
