import { createRoot } from 'react-dom/client';
import {createTheme, ThemeProvider} from '@mui/material/styles';
import Main from './Main.tsx';

const theme = createTheme({
    palette: {
        primary: {
            main: '#000000'
        }
    }
});

export default function App() {
    return (
        <ThemeProvider theme={theme}>
            <Main />
        </ThemeProvider>
    );
}

const rootElement = document.getElementById('root')!;
const root = createRoot(rootElement);
root.render(<App />);