(function (root) {
    function createResultRenderer(options) {
        let currentUrl = null;
        const resultContent = options.resultContent;
        const ImageCtor = options.ImageCtor || root.Image;
        const revokeObjectURL = options.revokeObjectURL || ((url) => root.URL.revokeObjectURL(url));
        const requestFrame = options.requestAnimationFrame || root.requestAnimationFrame || ((callback) => setTimeout(callback, 0));

        function applyImageSize(image) {
            if (!image.naturalWidth || !image.naturalHeight) return;
            resultContent.style.setProperty('--result-width', `${image.naturalWidth}px`);
            resultContent.style.setProperty('--result-aspect', image.naturalWidth / image.naturalHeight);
            resultContent.style.aspectRatio = `${image.naturalWidth} / ${image.naturalHeight}`;
            resultContent.classList.add('has-result');
        }

        return function renderResultImage(nextUrl) {
            const previousUrl = currentUrl;
            const previousImage = resultContent.firstElementChild;
            const nextImage = new ImageCtor();

            nextImage.alt = '';
            nextImage.classList.add('result-image');
            nextImage.classList.add('result-image-enter');

            return new Promise((resolve, reject) => {
                nextImage.onload = () => {
                    applyImageSize(nextImage);

                    if (!previousImage || !previousImage.classList.contains('result-image')) {
                        resultContent.replaceChildren(nextImage);
                        requestFrame(() => nextImage.classList.remove('result-image-enter'));
                        currentUrl = nextUrl;
                        resolve();
                        return;
                    }

                    resultContent.appendChild(nextImage);
                    requestFrame(() => {
                        previousImage.classList.add('result-image-exit');
                        nextImage.classList.remove('result-image-enter');
                    });

                    setTimeout(() => {
                        resultContent.replaceChildren(nextImage);
                        currentUrl = nextUrl;
                        if (previousUrl) revokeObjectURL(previousUrl);
                        resolve();
                    }, 200);
                };
                nextImage.onerror = () => {
                    revokeObjectURL(nextUrl);
                    reject(new Error('Failed to load generated result.'));
                };
                nextImage.src = nextUrl;
            });
        };
    }

    root.createResultRenderer = createResultRenderer;

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = { createResultRenderer };
    }
})(typeof window !== 'undefined' ? window : globalThis);
