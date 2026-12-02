import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CKEditorModule } from 'src/ckeditor';

import { ShadowRootHostModule } from '../shared/shadow-root-host.module';
import { ShadowRootModeSelectModule } from '../shared/shadow-root-mode-select.module';
import { ShadowDomUsageComponent } from './shadow-dom-usage.component';

@NgModule( {
	declarations: [
		ShadowDomUsageComponent
	],
	imports: [
		CommonModule,
		CKEditorModule,
		ShadowRootHostModule,
		ShadowRootModeSelectModule,
		RouterModule.forChild( [
			{
				path: '',
				component: ShadowDomUsageComponent
			}
		] )
	]
} )
export class ShadowDomUsageModule {}
