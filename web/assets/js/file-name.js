(function(root) {
    function truncateMiddleFilename(filename, maxLength) {
        if (!filename || filename.length <= maxLength) return filename;

        const dotIndex = filename.lastIndexOf('.');
        const hasExtension = dotIndex > 0 && dotIndex < filename.length - 1;
        const extension = hasExtension ? filename.slice(dotIndex) : '';
        const name = hasExtension ? filename.slice(0, dotIndex) : filename;
        const ellipsis = '...';
        const available = maxLength - extension.length - ellipsis.length;

        if (available <= 2) return `${filename.slice(0, Math.max(0, maxLength - ellipsis.length))}${ellipsis}`;

        const startLength = Math.ceil(available * 0.55);
        const endLength = available - startLength;

        return `${name.slice(0, startLength)}${ellipsis}${name.slice(Math.max(0, name.length - endLength))}${extension}`;
    }

    root.truncateMiddleFilename = truncateMiddleFilename;

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = { truncateMiddleFilename };
    }
})(typeof window !== 'undefined' ? window : globalThis);
