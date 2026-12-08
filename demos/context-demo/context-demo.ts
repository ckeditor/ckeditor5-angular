import { Component, ViewChild, type ElementRef } from '@angular/core';

import { AngularEditor } from 'src/editor/editor';
import { CKEditorComponent } from 'src/ckeditor/ckeditor.component';

@Component( {
	selector: 'context-demo',
	templateUrl: './context-demo.html',
	styleUrls: [ './context-demo.css' ],
	standalone: false
} )
export class ContextDemoComponent {
	public Editor = AngularEditor;
	@ViewChild( CKEditorComponent, { static: true } ) public ckeditor?: ElementRef<CKEditorComponent>;

	public contextConfig: any;
	public context: any;
	public config: any;
	public ready = false;

	private isDestroyed = false;

	public onReady( editor: AngularEditor ): void {
		console.log( editor );
	}

	public ngAfterViewInit(): void {
		this.contextConfig = {
			// Fill in cloud services data here:
			collaboration: {
				channelId: 'foobar'
			}
		};

		AngularEditor.Context.create( this.contextConfig )
			.then( context => {
				// The demo went away while the context was being created. Nobody is going to use it,
				// so it has to go here.
				if ( this.isDestroyed ) {
					return context.destroy();
				}

				this.context = context;

				this.config = {
					context: this.context,
					collaboration: {
						channelId: 'foobar-baz'
					}
				};

				this.ready = true;
			} );
	}

	public async ngOnDestroy(): Promise<void> {
		this.isDestroyed = true;

		await this.context?.destroy();
	}
}
