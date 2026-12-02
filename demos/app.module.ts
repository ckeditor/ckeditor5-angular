import { BrowserModule } from '@angular/platform-browser';
import { NgModule, provideZoneChangeDetection } from '@angular/core';
import { RouterModule, type Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { CKEditorModule } from 'src/ckeditor/ckeditor.module';

const appRoutes: Routes = [
	{ path: '', redirectTo: '/simple-usage', pathMatch: 'full' },
	{
		path: 'context',
		loadChildren: () => import( './context-demo/context-demo.module' ).then( m => m.ContextDemoModule )
	},
	{
		path: 'forms',
		loadChildren: () => import( './demo-form/demo-form.module' ).then( m => m.DemoFormModule )
	},
	{
		path: 'reactive-forms',
		loadChildren: () => import( './demo-reactive-form/demo-reactive-form.module' ).then( m => m.DemoReactiveFormModule )
	},
	{
		path: 'error-handling',
		loadChildren: () => import( './error-handling-demo/error-handling-demo.module' ).then( m => m.ErrorHandlingDemoModule )
	},
	{
		path: 'simple-usage',
		loadChildren: () => import( './simple-usage/simple-usage.module' ).then( m => m.SimpleUsageModule )
	},
	{
		path: 'simple-cdn-usage',
		loadChildren: () => import( './simple-cdn-usage/simple-cdn-usage.module' ).then( m => m.SimpleCdnUsageModule )
	},
	{
		path: 'multi-root-usage',
		loadChildren: () => import( './multi-root-usage/multi-root-usage.module' ).then( m => m.MultiRootUsageModule )
	},
	{
		path: 'multi-root-cdn-usage',
		loadChildren: () => import( './multi-root-cdn-usage/multi-root-cdn-usage.module' ).then( m => m.MultiRootCdnUsageModule )
	},
	{
		path: 'shadow-dom-usage',
		loadChildren: () => import( './shadow-dom-usage/shadow-dom-usage.module' ).then( m => m.ShadowDomUsageModule )
	},
	{
		path: 'shadow-dom-cdn-usage',
		loadChildren: () => import( './shadow-dom-cdn-usage/shadow-dom-cdn-usage.module' ).then( m => m.ShadowDomCdnUsageModule )
	},
	{
		path: 'init-crash',
		loadChildren: () => import( './initialization-crash/initialization-crash.module' ).then( m => m.InitializationCrashModule )
	}
];

@NgModule( {
	imports: [
		BrowserModule,
		CKEditorModule,
		RouterModule.forRoot( appRoutes, {
			onSameUrlNavigation: 'reload'
		} )
	],
	declarations: [
		AppComponent
	],
	providers: [
		provideZoneChangeDetection()
	],
	bootstrap: [ AppComponent ]
} )

export class AppModule {}
