import { Typography, FormControlLabel, Switch, Box, FormGroup } from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../renderer";

export default function Settings() {
    const { showAll, setShowAll, showBrowser, setShowBrowser, showTerminal, setShowTerminal, showExplorer, setShowExplorer, showKill, setShowKill, autoScan, setAutoScan } = useContext(AppContext)!;
    const [startup, setStartup] = useState<boolean>(false);

    useEffect(() => {
        (async () => {
            const value = await window.electronAPI.getStartUp();
            setStartup(value);
        })();
    }, []);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Typography sx={{ textAlign: 'center', marginX: 5, fontSize: 12 }}>
                If you try to kill system processes without admin privileges, it will probably fail.
            </Typography>
            <FormGroup sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'center' }}>
                <FormControlLabel
                    control={
                        <Switch
                            checked={showAll}
                            onChange={(e) => setShowAll(e.target.checked)}
                        />
                    }
                    label="Show all ports"
                    labelPlacement="bottom"
                />
                <FormControlLabel
                    control={
                        <Switch
                            checked={startup}
                            onChange={(e) => {
                                window.electronAPI.setStartUp(e.target.checked);
                                setStartup(e.target.checked);
                            }
                            }
                        />
                    }
                    label="Launch at startup"
                    labelPlacement="bottom"
                />
                <FormControlLabel
                    control={
                        <Switch
                            checked={showBrowser}
                            onChange={(e) => setShowBrowser(e.target.checked)}
                        />
                    }
                    label="Show browser"
                    labelPlacement="bottom"
                />
                <FormControlLabel
                    control={
                        <Switch
                            checked={showTerminal}
                            onChange={(e) => setShowTerminal(e.target.checked)}
                        />
                    }
                    label="Show terminal"
                    labelPlacement="bottom"
                />
                <FormControlLabel
                    control={
                        <Switch
                            checked={showExplorer}
                            onChange={(e) => setShowExplorer(e.target.checked)}
                        />
                    }
                    label="Show explorer"
                    labelPlacement="bottom"
                />
                <FormControlLabel
                    control={
                        <Switch
                            checked={showKill}
                            onChange={(e) => setShowKill(e.target.checked)}
                        />
                    }
                    label="Show kill"
                    labelPlacement="bottom"
                />
                <FormControlLabel
                    control={
                        <Switch
                            checked={autoScan}
                            onChange={(e) => setAutoScan(e.target.checked)}
                        />
                    }
                    label="Open auto-scan (Every 5 seconds)"
                    labelPlacement="bottom"
                />
            </FormGroup>
        </Box>
    )
}