import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<App
			api={{
				theme: 'light',
				locale: 'zh-CN',
				navigate: () => undefined,
				event: {
					on: () => undefined,
					off: () => undefined,
					emit: () => undefined,
				},
				ui: { showToast: () => undefined },
			}}
			plugin={{ id: 'remoteReact', version: '1.0.0', routePath: '/remote-react' }}
		/>
	</StrictMode>,
);
