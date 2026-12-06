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

function makeImage(src, height) {
    return Object.assign(document.createElement('img'), {
        src: src,
        id: 'new_cheese',
        style: `height: ${height}px; grid-area: 1/1`,
    })
}