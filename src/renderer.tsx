import { createRoot } from 'react-dom/client';

const App = () => {
    return (
        <>
            HELLO
        </>
    );
}

const rootElement = document.getElementById('root')!;
const root = createRoot(rootElement);
root.render(<App />);