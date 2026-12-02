import 'zone.js';
import './styles.css';

import { platformBrowser } from '@angular/platform-browser';

import { AppModule } from './app/app.module';

window.CKEDITOR_GLOBAL_LICENSE_KEY = import.meta.env.CKEDITOR_LICENSE_KEY || 'GPL';

platformBrowser()
	.bootstrapModule( AppModule )
	.catch( err => console.log( err ) );
