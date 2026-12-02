import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CKEditorModule } from 'src/ckeditor';
import { SimpleCdnUsageComponent } from './simple-cdn-usage.component';

@NgModule( {
	declarations: [
		SimpleCdnUsageComponent
	],
	imports: [
		CommonModule,
		CKEditorModule,
		RouterModule.forChild( [
			{
				path: '',
				component: SimpleCdnUsageComponent
			}
		] )
	]
} )
export class SimpleCdnUsageModule {}
