// Run from the project root. The checked-in HTML works without a build step.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const css = readFileSync('styles.css', 'utf8');
const sections = css.split(/^\/\* critical: (.+?) \*\/\s*$/gm);
const pages = readdirSync('.').filter(name => name.endsWith('.html'));
const check = process.argv.includes('--check');

function criticalStyles(page) {
    let styles = '';
    for (let i = 1; i < sections.length; i += 2) {
        const targets = sections[i].split(' ');
        if (targets.includes('*') || targets.includes(page)) styles += sections[i + 1];
    }
    // Keep spaces inside strings, descendant selectors and calc() expressions.
    return styles.replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/"[^"]*"|'[^']*'|\s*([{};,])\s*|\s+/g, (token, punctuation) =>
            /^["']/.test(token) ? token : punctuation || ' ')
        .trim();
}

for (const file of pages) {
    const html = readFileSync(file, 'utf8');
    const block = /<style id="critical-css">[\s\S]*?<\/style>/;
    if (!block.test(html)) throw new Error('Missing critical-css block in ' + file);
    const styles = criticalStyles(file.slice(0, -5));
    const result = html.replace(block, () => '<style id="critical-css">' + styles + '</style>');
    if (result === html) continue;
    if (check) {
        console.error(file + ' needs updated critical CSS');
        process.exitCode = 1;
    } else {
        writeFileSync(file, result);
    }
}
