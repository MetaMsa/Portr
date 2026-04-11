import FolderIcon from '@mui/icons-material/Folder';
import TerminalIcon from '@mui/icons-material/Terminal';
import CancelIcon from '@mui/icons-material/Cancel';
import LanguageIcon from '@mui/icons-material/Language';
import { Box, IconButton, Typography, LinearProgress, Badge } from '@mui/material';
import { useContext, useEffect, useState } from 'react';
import { AppContext } from './renderer';

export default function Main() {
    const [ports, setPorts] = useState<PortInfo[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [icons, setIcons] = useState<Record<string, string>>({});
    const { showAll, showBrowser, showTerminal, showExplorer, showKill, autoScan } = useContext(AppContext)!;

    const fetchData = async () => {
        setLoading(true);
        try {
            const list = await window.electronAPI.scanPorts(showAll);
            setPorts(list);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();

        if (!autoScan) return;

        const id = setInterval(fetchData, 60000);

        return () => clearInterval(id);
    }, [showAll, autoScan]);


    const fetchIcons = async () => {
        const iconPorts = ports.filter(p => p.processDirectory !== "Unknown");

        const entries = await Promise.all(
            iconPorts.map(async (p) => {
                const icon = await window.electronAPI.getIcon(p.id);
                return [p.id, icon] as const;
            })
        );

        const map: Record<string, string> = Object.fromEntries(entries);

        setIcons(prev => ({ ...prev, ...map }));
    };

    useEffect(() => {
        if (ports.length > 0) {
            fetchIcons();
        }
    }, [ports]);


    const formatToken = (token: string) => {
        if (token.length < 13) return token;
        return `${token.slice(0, 6)}...${token.slice(
            token.length - 6,
            token.length
        )}`;
    };

    return (
        <>
            {loading ? (
                <LinearProgress aria-label="Loading…" />
            ) : (ports.length !== 0 ? ports.map((p) => (
                <Box component="div" key={p.id} sx={{ marginX: 1, marginY: 0.75, display: 'flex', justifyContent: 'space-between' }}>
                    <Box component="span">
                        <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box component="span" sx={{ fontWeight: 'fontWeightBold' }}>:{p.port}</Box>
                            {p.projectDirectory === "Unknown" ? <Badge color="warning" badgeContent={"!"} sx={{ zIndex: -1 }}>
                                <Box component="span" sx={{ bgcolor: 'text.secondary', borderRadius: 2, padding: 1 }}>  <img src={icons[p.id] || "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAACQSURBVFhH7dcxCoAwDAVQj+TdNJQOgoggnrLqBbp3UbI4hFBsI+jwA59O/XlLhzbNH8c7Ct71Z10oEFErO4uGi1JKVeG70zhEE8IKOPbNhrAC+DQh3gCYEG8BOFUIWVIS7W4xQit5mnWZlad5J8pd6lgAuXCv3KUOAAAAAAAAAAAAAAAAeNcZPqe5dEHu+nwucOaKgmovv7oAAAAASUVORK5CYII="} alt="icon" style={{ width: 15 }} /> {formatToken(p.projectName.replace(".exe", ""))} </Box>
                            </Badge> : <Box component="span" sx={{ bgcolor: 'text.secondary', borderRadius: 2, padding: 1 }}>  <img src={icons[p.id] || "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAACQSURBVFhH7dcxCoAwDAVQj+TdNJQOgoggnrLqBbp3UbI4hFBsI+jwA59O/XlLhzbNH8c7Ct71Z10oEFErO4uGi1JKVeG70zhEE8IKOPbNhrAC+DQh3gCYEG8BOFUIWVIS7W4xQit5mnWZlad5J8pd6lgAuXCv3KUOAAAAAAAAAAAAAAAAeNcZPqe5dEHu+nwucOaKgmovv7oAAAAASUVORK5CYII="} alt="icon" style={{ width: 15 }} /> {formatToken(p.projectName.replace(".exe", ""))} </Box>}
                        </Box>
                        <Box component="span" sx={{ display: 'block', overflow: 'hidden' }}>
                            <Typography noWrap>
                                {formatToken(p.processName.replace(".exe",""))} • {formatToken(p.projectDirectory)}
                            </Typography>
                        </Box>
                    </Box>
                    <Box component="span" sx={{ display: 'flex' }}>
                        {showBrowser && <IconButton onClick={() => window.electronAPI.openLink(`http://localhost:${p.port}`)}><LanguageIcon /></IconButton>}
                        {showTerminal && <IconButton disabled={p.projectDirectory === "Unknown"} onClick={() => window.electronAPI.openTerminal(p.projectDirectory)}><TerminalIcon /></IconButton>}
                        {showExplorer && <IconButton disabled={p.projectDirectory === "Unknown"} onClick={() => window.electronAPI.openExplorer(p.projectDirectory)}><FolderIcon /></IconButton>}
                        {showKill && <IconButton onClick={() => {
                            window.electronAPI.killProcess(p.pid);
                            fetchData();
                        }}><CancelIcon /></IconButton>}
                    </Box>
                </Box>
            )) : <Box component={"div"}> Açık port yok </Box>
            )
            }
        </>
    );
}