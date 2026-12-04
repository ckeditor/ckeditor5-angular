import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CKEditorModule } from 'src/ckeditor';
import { CKEditorStylesModule } from '../shared/ckeditor-styles.module';
import { SimpleUsageComponent } from './simple-usage.component';

@NgModule( {
	declarations: [
		SimpleUsageComponent
	],
	imports: [
		CKEditorModule,
		CKEditorStylesModule,
		RouterModule.forChild( [
			{
				path: '',
				component: SimpleUsageComponent
			}
		] )
	]
} )
export class SimpleUsageModule {}
