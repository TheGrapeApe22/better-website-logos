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

    replaceIcon(oldIcon, newIcon, {matchOldWidth=false, matchOldHeight=false}={}) {
        if (document.querySelector(`#${newIcon.id}`)) return; // success
        if (!oldIcon) return; // failure

        if (matchOldWidth) {
            newIcon.style.maxWidth = `${oldIcon.clientWidth}px`;
            newIcon.style.width = `${oldIcon.clientWidth}px`;
        }

        if (matchOldHeight) {
            newIcon.style.maxHeight = `${oldIcon.clientHeight}px`;
            newIcon.style.height = `${oldIcon.clientHeight}px`;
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

const Assets = {
    SILICON: 'data:image/webp;base64,UklGRn4AAABXRUJQVlA4THIAAAAvH8AHEArIkeTGkfwa09aK9Xm1APZ8oxMCgcQrsDFmFggkikHtsG7/J2D/l2+F908wBPmIEYVgQCloaQQNCFQMBIZePAVG7rPAwP0lga8JfE1g4CrxvI1DY1uH0g0cClfbp0MSuM4+1bfb235nJ2v7jwQ=',
    HYDROGEN: 'data:image/webp;base64,UklGRugAAABXRUJQVlA4TNsAAAAvH8AHEAanESBJSv6BtDtHLjhcZzJP91Lgt420jeRfQdGjt/Lo0SQpbNu2+f9iplMG2UYSeZAxP8hATmQM3LZtJLuIc3vkFfefxIIlqyaWOUl+YF1La4harLGSYk24ZRlXwL/v5XBZLABAz+jzv+V7hDWjAEHNrLEY30AXUJpZ1B3rAFkARV47sd6459I31b9h5QFaYHkMqy/D8hgW6hDA3Kz/C6ADrPEwJwc0SllMnmrBwNX8rXO5tYtdAacBLuDSSYAVAAk428tdjKjRzr5Go+4TcYnrhZF+SRcA',
    CHEESE: 'https://assets.streamlinehq.com/image/private/w_512,h_512,ar_1/f_auto/v1/icons/1/cheese-wedge-q0q6qtjkwiiw3et7lmiof.png/cheese-wedge-69k3zsn482n6y8ul49j4s.png',
    OZONE: 'https://static.wikia.nocookie.net/mindustry-unofficial/images/d/de/Ozone.png/revision/latest',
    GRAPES: 'https://assets.streamlinehq.com/image/private/w_512,h_512,ar_1/f_auto/v1/icons/2/grapes-r90n8vc4mxdmxua53ax34.png/grapes-tdoq6u9a0eoh7wvcoeqk9u.png',
    GRMAIL: 'https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/assets/icons/grmail.png',
    TUNGSTEN: 'data:image/webp;base64,UklGRjoBAABXRUJQVlA4TC0BAAAvH8AHENegqG0kx8ufzBLb5/WCQ1HbSI75oziMvcw+FLVtJHn4Exs085y9Vwgh2cqC/A/yRYIMpEB6HkW2/GgUNnKy5+QJXztL7+XmuHXgIVionXt3rurDPO0LN8epB42DIIDYSJIiqZehFmapl/w3FLvrXm9ARP8ZuG3bSI56e6avOP9ZolRE0ugHE3mSRL/4KdpvUo5UrDB0bWHC2KDORDJkL2KfFkBdFPV9KXXyug8wIkStmy4BYZoCnuFTtqoLFtVlqG792tXIKML8fMs5NxGGUmz8jWVwTK1T3ga8oS8MQGHr9EWn23drqypjplYP4Nta1EXq2jWw0xLTwrHpXI4pvAiTToHxfK5+XFR1agnPV1MwPOp+MlEr20qxs5qNM2WL0+us6n755zkBAA==',
    BERYLLIUM: 'https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/assets/icons/HD_beryl.webp',
    GOOLOGY: 'https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/assets/icons/goology.png',
    GOOLOGY_DARK: 'https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/assets/icons/goology_dark.png',
    ARKYCITE: 'data:image/webp;base64,UklGRhwBAABXRUJQVlA4TBABAAAvH8AHEK+gpm0jKPw53vRiuKxHQk3bRlD4s7tvPxbNqKBtGyaoh3kc+gxEkrFBfC0h1aKHOkTdqxjJe0bUgAUOaKCAaEdn33R0znkBCBzGttVEGJ5fjKSl/1pXfjAUENF/Bm7bNpLttjc7X1G/JE+4tFiZCUzkbZkgyt8NplmFgJsG7poMJsNt8n668YMZXu2JzEs/9s7147VB1h7+ca67bO3BNep1ctpb+tYD4OXEELaGseMVaQkHZAOQI4GBP9ASNjD16ocpSHW79P0IiRJYrYvXZogRWs4VWI9jNZyMwL1tp9xH5WgyHJyksekHL0eF87JhV2Mp0u+ODTQrhyYUtZtqUk4Cv2pUaRqp1MdUAQ==',
    GOOGLE_CHEESE: 'data:image/png;base64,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',
};