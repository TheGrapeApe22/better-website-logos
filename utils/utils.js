const Utils = {
    waitForElement(selector) {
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
    },

    async applyWhenAvailable(selector, fn) {
        const el = await this.waitForElement(selector);
        fn(el);
    },

    setAttribute(el, attr, newValue, persistent=false) {
        if (!el) return;
        
        const do_replacement = () => {
            if (el.getAttribute(attr) !== newValue)
                el.setAttribute(attr, newValue);
            
            // srcset thing
            if (attr === 'src' && el.srcset != el.src)
                el.srcset = el.src;
        };

        if (persistent)
            (new MutationObserver(do_replacement)).observe(el, {attributeFilter: [attr]});
        do_replacement();
    },

    setTabIcon(src) {
        const icons = document.querySelectorAll('head > link[rel~="icon"]');
        if (icons.length > 0) {
            icons.forEach(icon => this.setAttribute(icon, 'href', src, true));
        }
        else {
            document.head?.appendChild(Object.assign(document.createElement('link'), {
                rel: 'icon',
                href: src,
                id: 'new_cheese_icon'
            }));
        }
    },

    createIcon(src, id, styles={}) {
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
    },

    overlayIcon(oldIcon, newIcon, cropLeft='0') {
        if (document.querySelector(`#${newIcon.id}`)) return; // success
        if (!oldIcon) return; // failure
        
        oldIcon.style.gridArea = '1 / 1';
        oldIcon.style.clipPath = `inset(0 0 0 ${cropLeft})`;

        const container = oldIcon.parentElement;
        container.style.display = 'grid';
        container.style.alignItems = 'center';
        container.appendChild(newIcon);
    },

    replaceIcon(oldIcon, newIcon, matchOldSize = false) {
        if (document.querySelector(`#${newIcon.id}`)) return; // success
        if (!oldIcon) return; // failure

        if (matchOldSize) {
            newIcon.style.maxHeight = `${oldIcon.clientHeight}px`;
            newIcon.style.maxWidth = `${oldIcon.clientWidth}px`;
            newIcon.style.width = `${oldIcon.clientWidth}px`;
        }

        oldIcon.parentElement.prepend(newIcon);
        oldIcon.remove();
    },

    filterText(el, oldText, newText, persistent=false) {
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
    },
};