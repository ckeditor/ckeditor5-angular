import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CKEditorModule } from 'src/ckeditor';
import { SimpleCdnUsageComponent } from './simple-cdn-usage.component';

@NgModule( {
	declarations: [
		SimpleCdnUsageComponent
	],
	imports: [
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
