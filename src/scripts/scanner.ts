import { exec } from 'child_process';
import { randomUUID } from 'crypto';
import fs from 'fs';
import path from 'path';

function run(cmd: string): Promise<string> {
    return new Promise((resolve, reject) => {
        exec(cmd, { encoding: 'utf8', maxBuffer: 1024 * 1024 * 10 }, (error, stdout, stderr) => {
            if (error) {
                reject(stderr || error.message);
                return;
            }
            resolve(stdout);
        });
    });
}

function extractProjectRoot(cmd: string | null | undefined): string | null {
    if (!cmd) return null;
    const genericRootRegex = /([A-Z]:\\.*?)(?=\\(?:node_modules|artisan|manage\.py|venv|bin\\rails|bin))/i;
    const match = cmd.match(genericRootRegex);
    return match ? match[1] : null;
}

function getProjectName(root: string): string {
    const files = ['package.json', 'composer.json', 'setup.py', 'Gemfile'];
    for (const f of files) {
        const filePath = path.join(root, f);
        if (fs.existsSync(filePath)) {
            if (f !== 'Gemfile') {
                try {
                    const json = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
                    if (json.name) return json.name;
                } catch { }
            }
            return path.basename(root);
        }
    }
    return path.basename(root);
}

export async function scanPorts(isShowAll: boolean): Promise<PortInfo[]> {
    const filter = isShowAll
    ? "1 -eq 1"
    : "$_.OwningProcess -gt 4 -and $proc -and $proc.ExecutablePath";

    const cmd = `powershell -NoProfile -ExecutionPolicy Bypass -Command "Get-NetTCPConnection -State Listen | ForEach-Object { $proc = Get-CimInstance Win32_Process -Filter \\"ProcessId = $($_.OwningProcess)\\" -ErrorAction SilentlyContinue; if(${filter}) { [PSCustomObject]@{Port=$_.LocalPort; PID=$_.OwningProcess; Name=$proc.Name; Path=$proc.ExecutablePath; CommandLine=$proc.CommandLine} } } | ConvertTo-Json"`;

    const raw = await run(cmd);

    if (!raw.trim()) {
        throw new Error("Boş çıktı geldi.");
    }

    let data = JSON.parse(raw);

    if (!Array.isArray(data)) {
        data = [data];
    }

    const results: PortInfo[] = [];

    for (const item of data) {
        const root = extractProjectRoot(item.CommandLine);
        const projectName = root ? getProjectName(root) : null;

        results.push({
            id: randomUUID(),
            port: Number(item.Port),
            pid: Number(item.PID),
            projectName: projectName || item.Name || 'Unknown',
            processName: item.Name || 'Unknown',
            projectDirectory: root?.split('" ')[1] || item.Path || 'Unknown',
            processDirectory: item.Path || 'Unknown'
        });
    }

    return results;
}

export async function killProcess(pid: number) {
    await run(`taskkill /PID ${pid} /F`);
}