function setTabIcon(src) {
    const icons = document.querySelectorAll('head > link[rel~="icon"]');
    if (!icons.length) {
        document.head?.appendChild(Object.assign(document.createElement('link'), {
            rel: 'icon',
            href: src,
            id: 'new_cheese_icon'
        }));
    }
    else {
        icons.forEach(item => {
            if (item.href !== src)
                item.setAttribute("href", src);
        });
    }
}

function createIcon(src, styles, id) {
    const img = Object.assign(document.createElement('img'), {
        src: src,
        id: `new_cheese_${id}`,
        style: ''
    });
    Object.assign(img.style, {
        gridArea: '1/1',
        zIndex: 999,
        ...styles,
    });
    return img;
}

function overlayIcon(oldIcon, newIcon, cropLeft='0') {
    if (document.querySelector(`#${newIcon.id}`)) return; // success
    if (!oldIcon) return; // failure
    
    oldIcon.style.gridArea = '1 / 1';
    oldIcon.style.clipPath = `inset(0 0 0 ${cropLeft})`;

    const container = oldIcon.parentElement;
    container.style.display = 'grid';
    container.style.alignItems = 'center';
    container.appendChild(newIcon);
}

function replaceIcon(oldIcon, newIcon) {
    if (document.querySelector(`#${newIcon.id}`)) return; // success
    if (!oldIcon) return; // failure

    oldIcon.parentElement.prepend(newIcon);
    oldIcon.remove();
}

function replaceText(selectors, oldText, newText) {
    for (const s of selectors) {
        const el = document.querySelector(s);
        if (!el) continue;
        el.childNodes.forEach(node => {
            if (node.nodeType === Node.TEXT_NODE)
                node.nodeValue = node.nodeValue.replaceAll(oldText, newText);
        });
    }
}

function applyPersistent(el, attr, fn) {
    if (!el) return;

    (new MutationObserver(() => {
        fn(el);
    })).observe(el, {attributeFilter: [attr], characterData: true});

    fn(el);
}

function replaceAttributePersistent(el, attr, newValue) {
    applyPersistent(el, attr, e => {
        if (e.getAttribute(attr) !== newValue)
            e.setAttribute(attr, newValue);
    });
}

function replaceTextPersistent(el, attr, oldText, newText) {
    applyPersistent(el, attr, e => {
        e.childNodes.forEach(node => {
            if (node.nodeType === Node.TEXT_NODE)
                node.nodeValue = node.nodeValue.replaceAll(oldText, newText);
        });
    });
}

function awaitElement(selector) {
    return new Promise(resolve => {
        const el = document.querySelector(selector);
        if (el) return resolve(el);

        const observer = new MutationObserver(() => {
            const el = document.querySelector(selector);
            if (el) {
                observer.disconnect();
                resolve(el);
            }
        });

        observer.observe(document.documentElement, {childList: true, subtree: true});
    });
}