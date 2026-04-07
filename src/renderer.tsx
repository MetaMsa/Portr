import { createRoot } from 'react-dom/client';

const App = () => {
    return (
        <>
            <button onClick={() => window.electronAPI.hideWindow()}>
                Hide Window
            </button>
        </>
    );
}

const rootElement = document.getElementById('root')!;
const root = createRoot(rootElement);
root.render(<App />);