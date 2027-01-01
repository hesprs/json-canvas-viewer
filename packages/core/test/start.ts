import { Controls, JSONCanvasViewer, Minimap, MistouchPreventer } from '@';
import canvas from '@repo/shared/demo.canvas';
import type { Options } from '@';

const options = {
	canvas,
	container: document.body,
	loading: 'lazy',
	preventMistouchAtStart: false,
	theme: 'dark',
} satisfies Options<[Controls, Minimap, MistouchPreventer]>;

new JSONCanvasViewer(options, [Controls, Minimap, MistouchPreventer]);
