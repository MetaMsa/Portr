const { execSync } = require('child_process');

export function getIconAsBase64(exePath: string) {
    const psCommand = `
        Add-Type -AssemblyName System.Drawing;
        $icon = [System.Drawing.Icon]::ExtractAssociatedIcon('${exePath}');
        $bitmap = $icon.ToBitmap();
        $stream = New-Object System.IO.MemoryStream;
        $bitmap.Save($stream, [System.Drawing.Imaging.ImageFormat]::Png);
        [Convert]::ToBase64String($stream.ToArray());
    `;

    try {
        const base64 = execSync(`powershell -NoProfile -ExecutionPolicy Bypass -command "${psCommand.replace(/\n/g, '')}"`).toString();
        return `data:image/png;base64,${base64}`;
    } catch (err) {
        return null;
    }
}