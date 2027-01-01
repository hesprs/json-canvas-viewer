import Viewer from '@/Viewer';
import canvas from '@repo/shared/demo.canvas';

export default function render() {
	return (
		<Viewer
			className="canvas-viewer"
			canvas={canvas}
			text={() => <p>this is a Preact component</p>}
		/>
	);
}
