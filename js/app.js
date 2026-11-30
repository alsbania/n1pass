window.n1p = {
    get(key) {
        try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
        try { localStorage.setItem(key, value); } catch { }
    },
    remove(key) {
        try { localStorage.removeItem(key); } catch { }
    },
    confirm(message) {
        return window.confirm(message);
    },
    prompt(message) {
        return window.prompt(message);
    },
    download(filename, text, mime) {
        const type = (mime || 'application/octet-stream') + ';charset=utf-8';
        const blob = new Blob([text], { type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
    }
};
