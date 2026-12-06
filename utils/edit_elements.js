function setTabIcon(src) {
    const icons = document.querySelectorAll('head > link[rel~="icon"]');
    if (!icons.length) {
        const newIcon = document.createElement('link');
        newIcon.rel = 'icon';
        newIcon.href = src;
        document.head.appendChild(newIcon);
    }
    else
        icons.forEach(item => {item.setAttribute("href", src);});
}

function createImage(src, styles) {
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
