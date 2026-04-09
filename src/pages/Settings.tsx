import { FormGroup, FormControlLabel, Switch, Link, Box } from "@mui/material";

export default function Settings() {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', marginX: 'auto' }}>
            <FormGroup>
                <FormControlLabel control={<Switch />} label="Show All (System Processes)" />
            </FormGroup>
            <Link
                href="https://google.com"
                onClick={(e) => {
                    e.preventDefault();
                    window.electronAPI.openLink("https://github.com/MetaMsa");
                }}
            >
                Mehmet Serhat ASLAN (@metamsa)
            </Link>
        </Box>
    )
}