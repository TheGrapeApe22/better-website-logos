function setTabIcon(src) {
    const icons = document.querySelectorAll('head > link[rel~="icon"]');
    if (!icons.length) {
        document.head.appendChild(Object.assign(document.createElement('link'), {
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

function createIcon(src, styles) {
    const img = Object.assign(document.createElement('img'), {
        src: src,
        id: 'new_cheese'
    })
    Object.assign(img.style, {
        gridArea: '1/1',
        zIndex: 999,
        ...styles,
    });
    return img;
}

function overlayIcon(oldIcon, newIcon, cropLeft='0') {
    if (document.querySelector('#new_cheese'))
        return true;

    if (!oldIcon) return false;
    oldIcon.style.gridArea = '1 / 1';
    oldIcon.style.clipPath = `inset(0 0 0 ${cropLeft})`;

    const container = oldIcon.parentElement;
    container.style.display = 'grid';
    container.style.alignItems = 'center';
    container.appendChild(newIcon);

    return true;
}

function replaceIcon(oldIcon, newIcon) {
    if (document.querySelector('#new_cheese')) return true;
    
    if (!oldIcon) return false;
    
    const container = oldIcon.parentElement;
    container.prepend(newIcon);

    Object.assign(container.style, {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    });
    
    oldIcon.remove();
    return true;
}

function replaceText(el, oldText, newText) {
    if (!el) return;
    el.childNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE)
            node.nodeValue = node.nodeValue.replaceAll(oldText, newText);
    });
}