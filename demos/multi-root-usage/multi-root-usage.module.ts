import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CKEditorModule } from 'src/ckeditor';
import { CKEditorStylesModule } from '../shared/ckeditor-styles.module';
import { MultiRootUsageComponent } from './multi-root-usage.component';

@NgModule( {
	declarations: [
		MultiRootUsageComponent
	],
	imports: [
		CommonModule,
		CKEditorModule,
		CKEditorStylesModule,
		RouterModule.forChild( [
			{
				path: '',
				component: MultiRootUsageComponent
			}
		] )
	]
} )
export class MultiRootUsageModule {}
