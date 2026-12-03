import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CKEditorModule } from 'src/ckeditor';
import { MultiRootCdnUsageComponent } from './multi-root-cdn-usage.component';

@NgModule( {
	declarations: [
		MultiRootCdnUsageComponent
	],
	imports: [
		CommonModule,
		CKEditorModule,
		RouterModule.forChild( [
			{
				path: '',
				component: MultiRootCdnUsageComponent
			}
		] )
	]
} )
export class MultiRootCdnUsageModule {}
