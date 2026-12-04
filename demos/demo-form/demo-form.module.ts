import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { CKEditorModule } from 'src/ckeditor';
import { CKEditorStylesModule } from '../shared/ckeditor-styles.module';
import { DemoFormComponent } from './demo-form.component';

@NgModule( {
	declarations: [
		DemoFormComponent
	],
	imports: [
		FormsModule,
		ReactiveFormsModule,
		CKEditorModule,
		CKEditorStylesModule,
		RouterModule.forChild( [
			{
				path: '',
				component: DemoFormComponent
			}
		] )
	]
} )
export class DemoFormModule {}
