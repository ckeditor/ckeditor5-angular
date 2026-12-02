import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CKEditorModule } from 'src/ckeditor';
import { CKEditorStylesModule } from '../shared/ckeditor-styles.module';
import { InitializationCrashComponent } from './initialization-crash.component';

@NgModule( {
	declarations: [
		InitializationCrashComponent
	],
	imports: [
		CommonModule,
		CKEditorModule,
		CKEditorStylesModule,
		RouterModule.forChild( [
			{
				path: '',
				component: InitializationCrashComponent
			}
		] )
	]
} )
export class InitializationCrashModule {}
