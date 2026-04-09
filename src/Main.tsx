import Button from '@mui/material/Button';
import CloseFullscreenIcon from '@mui/icons-material/CloseFullscreen';
import ReplayIcon from '@mui/icons-material/Replay';
import SettingsIcon from '@mui/icons-material/Settings';
import FolderIcon from '@mui/icons-material/Folder';
import TerminalIcon from '@mui/icons-material/Terminal';
import CancelIcon from '@mui/icons-material/Cancel';
import LanguageIcon from '@mui/icons-material/Language';
import Badge from '@mui/material/Badge';
import { Box, IconButton } from '@mui/material';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from 'react';
import LinearProgress from '@mui/material/LinearProgress';

export default function Main() {
    const [ports, setPorts] = useState<PortInfo[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [icons, setIcons] = useState<Record<string, string>>({});
    const [showAll, setShowAll] = useState<boolean>(false);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const list = await window.electronAPI.scanPorts(showAll);
            setPorts(list);
        };

        fetchData();
    }, [showAll]);

    useEffect(() => {
        const fetchIcons = async () => {
            const iconPorts = ports.filter(p => p.processDirectory !== "Unknown");

            const entries = await Promise.all(
                iconPorts.map(async (p) => {
                    const icon = await window.electronAPI.getIcon(p.id);
                    return [p.id, icon] as const;
                })
            );

            const map: Record<string, string> = Object.fromEntries(entries);

            setIcons(map);
            setLoading(false);
        };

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
            <Box component="div" sx={{ display: 'flex', justifyContent: 'space-between', borderBottom: 1, position: 'fixed', top: 0, width: '100%', backgroundColor: 'background.paper', zIndex: 1 }}>
                <IconButton onClick={() => window.electronAPI.openSettings()}><SettingsIcon /></IconButton>
                <IconButton onClick={() => window.electronAPI.hideWindow()}><CloseFullscreenIcon /></IconButton>
            </Box>
            <Box component="div" sx={{ display: 'flex', flexDirection: 'column', marginY: 5, alignContent: 'center' }}>
                {loading ? (
                    <LinearProgress aria-label="Loading…" />
                ) : (ports.length !== 0 ? ports.map((p) => (
                        <Box component="div" key={p.id} sx={{ marginX: 1, marginY: 2, display: 'flex', justifyContent: 'space-between' }}>
                            <Box component="span">
                                <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Box component="span" sx={{ fontWeight: 'fontWeightBold' }}>:{p.port}</Box>
                                    {p.projectDirectory === "Unknown" ? <Badge color="warning" badgeContent={"!"} sx={{ zIndex: -1 }}>
                                        <Box component="span" sx={{ bgcolor: 'text.secondary', borderRadius: 2, padding: 1 }}> {formatToken(p.projectName.replace(".exe", ""))} <img src={icons[p.id] || "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAACQSURBVFhH7dcxCoAwDAVQj+TdNJQOgoggnrLqBbp3UbI4hFBsI+jwA59O/XlLhzbNH8c7Ct71Z10oEFErO4uGi1JKVeG70zhEE8IKOPbNhrAC+DQh3gCYEG8BOFUIWVIS7W4xQit5mnWZlad5J8pd6lgAuXCv3KUOAAAAAAAAAAAAAAAAeNcZPqe5dEHu+nwucOaKgmovv7oAAAAASUVORK5CYII="} alt="icon" style={{ width: 15 }} /> </Box>
                                    </Badge> : <Box component="span" sx={{ bgcolor: 'text.secondary', borderRadius: 2, padding: 1 }}> {formatToken(p.projectName.replace(".exe", ""))} <img src={icons[p.id] || "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAACQSURBVFhH7dcxCoAwDAVQj+TdNJQOgoggnrLqBbp3UbI4hFBsI+jwA59O/XlLhzbNH8c7Ct71Z10oEFErO4uGi1JKVeG70zhEE8IKOPbNhrAC+DQh3gCYEG8BOFUIWVIS7W4xQit5mnWZlad5J8pd6lgAuXCv3KUOAAAAAAAAAAAAAAAAeNcZPqe5dEHu+nwucOaKgmovv7oAAAAASUVORK5CYII="} alt="icon" style={{ width: 15 }} /> </Box>}
                                </Box>
                                <Box component="span" sx={{ display: 'block', overflow: 'hidden' }}>
                                    <Typography
                                    >
                                        {formatToken(p.processName)} • {formatToken(p.projectDirectory)}
                                    </Typography>
                                </Box>
                            </Box>
                            <Box component="span" sx={{ display: 'flex' }}>
                                <IconButton disabled={p.projectDirectory === "Unknown"}><LanguageIcon /></IconButton>
                                <IconButton disabled={p.projectDirectory === "Unknown"}><TerminalIcon /></IconButton>
                                <IconButton disabled={p.projectDirectory === "Unknown"}><FolderIcon /></IconButton>
                                <IconButton><CancelIcon /></IconButton>
                            </Box>
                        </Box>
                    )) : <Box component={"div"}> Açık port yok </Box>
                )}
            </Box>
            <Box component="div" sx={{ display: 'flex', justifyContent: 'space-between', borderTop: 1, position: 'fixed', bottom: 0, width: '100%', backgroundColor: 'background.paper', zIndex: 1 }}>
                <Typography fontWeight={'fontWeightBold'} marginY={'auto'} marginLeft={2}>
                    <img src="data:image/png;base64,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" alt="logo" width={20} />
                    Portr
                </Typography>
                <IconButton onClick={() => window.location.reload()}><ReplayIcon /></IconButton>
            </Box>
        </>
    );
}