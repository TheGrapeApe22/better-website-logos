function waitForElement(selector) {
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

async function applyWhenAvailable(selector, fn) {
    const el = await waitForElement(selector);
    fn(el);
    el.srcset = el.src;
}

function setAttributePermanently(el, attr, newValue) {
    if (!el) return;
    
    const do_replacement = () => {
        if (el.getAttribute(attr) !== newValue)
            el.setAttribute(attr, newValue);
    };

    (new MutationObserver(do_replacement)).observe(el, {attributeFilter: [attr]});
    do_replacement();
}

function setTabIcon(src) {
    const icons = document.querySelectorAll('head > link[rel~="icon"]');
    if (icons.length > 0) {
        icons.forEach(icon => setAttributePermanently(icon, 'href', src));
    }
    else {
        document.head?.appendChild(Object.assign(document.createElement('link'), {
            rel: 'icon',
            href: src,
            id: 'new_cheese_icon'
        }));
    }
}

function createIcon(src, id, styles={}) {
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

function replaceIcon(oldIcon, newIcon, matchOldSize = false) {
    if (document.querySelector(`#${newIcon.id}`)) return; // success
    if (!oldIcon) return; // failure

    if (matchOldSize) {
        newIcon.style.maxHeight = `${oldIcon.clientHeight}px`;
        newIcon.style.maxWidth = `${oldIcon.clientWidth}px`;
        newIcon.style.width = `${oldIcon.clientWidth}px`;
    }

    oldIcon.parentElement.prepend(newIcon);
    oldIcon.remove();
}

function filterText(el, oldText, newText, persistent=false) {
    if (!el) return;

    const do_replacement = () => {
        el.childNodes.forEach(node => {
            if (node.nodeType === Node.TEXT_NODE) {
                const newValue = node.nodeValue.replaceAll(oldText, newText);
                if (node.nodeValue !== newValue)
                    node.nodeValue = newValue;
            }
        });
    };

    if (persistent)
        (new MutationObserver(do_replacement)).observe(el, {characterData: true, subtree: true, childList: true});

    do_replacement();
}