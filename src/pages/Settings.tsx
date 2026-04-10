import { FormGroup, FormControlLabel, Switch, Link, Box } from "@mui/material";
import useStorage from "../hooks/useStorage";

export default function Settings() {
    const [showAll, setShowAll] = useStorage('showAll', false);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', marginX: 'auto' }}>
            <FormGroup>
                <FormControlLabel control={<Switch />} value={showAll} onChange={setShowAll((prev: any) => !prev)} label="Show All (System Processes)" />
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