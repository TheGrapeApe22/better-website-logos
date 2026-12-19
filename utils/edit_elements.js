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

function replaceIcon(oldIcon, newIcon, matchOldSize = true) {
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

function replaceAttributePersistent(el, attr, newValue) {
    if (!el) return;
    
    const do_replacement = () => {
        if (el.getAttribute(attr) !== newValue)
            el.setAttribute(attr, newValue);
    };

    (new MutationObserver(do_replacement)).observe(el, {attributeFilter: [attr], characterData: true});
    do_replacement();
}

function filterText(el, oldText, newText, persistent=false) {
    if (!el) return;

    const do_replacement = () => {
        el.childNodes.forEach(node => {
            if (node.nodeType === Node.TEXT_NODE)
                node.nodeValue = node.nodeValue.replaceAll(oldText, newText);
        });
    };

    if (persistent)
        (new MutationObserver(do_replacement)).observe(el, {characterData: true, subtree: true, childList: true});

    do_replacement();
}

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