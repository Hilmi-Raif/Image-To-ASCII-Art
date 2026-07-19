(function(root) {
    function calculateStageGridSize(width) {
        const minSize = 18;
        const maxSize = 30;
        const preferredSize = 24;
        if (width <= minSize) return minSize;

        const columns = Math.max(1, Math.round(width / preferredSize));
        const size = width / columns;

        return Math.min(maxSize, Math.max(minSize, size));
    }

    function calculateStageGridTrackSizes(width, height) {
        return {
            column: calculateStageGridSize(width),
            row: calculateStageGridSize(height),
        };
    }

    function createStageGrid(container) {
        function update() {
            if (!container) return;
            const bounds = container.getBoundingClientRect();
            const width = container.clientWidth || bounds.width;
            const height = container.clientHeight || bounds.height;
            if (!width || !height) return;

            const tracks = calculateStageGridTrackSizes(width, height);
            container.style.setProperty('--stage-grid-column', `${tracks.column}px`);
            container.style.setProperty('--stage-grid-row', `${tracks.row}px`);
        }

        update();
        if (typeof ResizeObserver !== 'undefined') {
            const observer = new ResizeObserver(update);
            observer.observe(container);
            return { update, disconnect: () => observer.disconnect() };
        }

        window.addEventListener('resize', update);
        return { update, disconnect: () => window.removeEventListener('resize', update) };
    }

    root.calculateStageGridSize = calculateStageGridSize;
    root.calculateStageGridTrackSizes = calculateStageGridTrackSizes;
    root.createStageGrid = createStageGrid;

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = { calculateStageGridSize, calculateStageGridTrackSizes, createStageGrid };
    }
})(typeof window !== 'undefined' ? window : globalThis);
