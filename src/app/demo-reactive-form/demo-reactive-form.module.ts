import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { CKEditorModule } from 'src/ckeditor';
import { CKEditorStylesModule } from '../shared/ckeditor-styles.module';
import { DemoReactiveFormComponent } from './demo-reactive-form.component';

@NgModule( {
	declarations: [
		DemoReactiveFormComponent
	],
	imports: [
		FormsModule,
		ReactiveFormsModule,
		CommonModule,
		CKEditorModule,
		CKEditorStylesModule,
		RouterModule.forChild( [
			{
				path: '',
				component: DemoReactiveFormComponent
			}
		] )
	]
} )
export class DemoReactiveFormModule {}
