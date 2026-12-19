const fs = require('fs');
const files = ['cerita_laut_bersama.html', 'cilukba_laut.html', 'kelompokkan_laut.html', 'musik_laut.html', 'petualangan_garis_laut.html', 'puzzle_laut.html'];

const swCode = `
        // Register Service Worker for PWA support
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('./sw.js')
                    .then((registration) => {
                        console.log('Service Worker registered successfully');
                    })
                    .catch((error) => {
                        console.log('Service Worker registration failed:', error);
                    });
            });
        }`;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    if (!content.includes('navigator.serviceWorker.register')) {
        content = content.replace('    </script>\n</body>', swCode + '\n    </script>\n</body>');
        fs.writeFileSync(file, content);
        console.log(`Added SW registration to ${file}`);
    }
});
