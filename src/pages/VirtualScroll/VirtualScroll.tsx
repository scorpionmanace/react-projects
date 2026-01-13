
import { useState, useEffect, useRef } from 'react';
import './VirtualScroll.css';

const VirtualScroll = () => {
    // Configuration
    const TOTAL_ITEMS = 100000;
    const BOX_WIDTH = 200;
    const BOX_HEIGHT = 200;
    const GAP = 40;
    const CONTAINER_PADDING = 40;

    // State
    const [scrollTop, setScrollTop] = useState(0);
    const [containerWidth, setContainerWidth] = useState(window.innerWidth);

    // Initial Data
    // We use a ref for the large array so we don't recreate it
    const allItems = useRef(new Array(TOTAL_ITEMS).fill(0).map((_, index) => index + 1)).current;

    // Listen to Window events
    useEffect(() => {
        const handleScroll = () => {
            requestAnimationFrame(() => {
                setScrollTop(window.scrollY);
            });
        };

        const handleResize = () => {
            requestAnimationFrame(() => {
                setContainerWidth(window.innerWidth);
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleResize);

        // Initial setup
        setScrollTop(window.scrollY);
        setContainerWidth(window.innerWidth);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    // 1. Calculate Columns
    // Available width for items = total width - container padding
    const effectiveWidth = Math.max(0, containerWidth - (CONTAINER_PADDING * 2));
    // Number of columns calculation
    const columns = Math.max(1, Math.floor((effectiveWidth + GAP) / (BOX_WIDTH + GAP)));

    // 2. Calculate Rows
    const totalRows = Math.ceil(TOTAL_ITEMS / columns);
    const rowHeight = BOX_HEIGHT + GAP;

    // 3. Calculate View Window
    const viewHeight = window.innerHeight;
    const bufferRows = 2; // Render a bit extra above/below

    const startRow = Math.max(0, Math.floor(scrollTop / rowHeight) - bufferRows);
    const endRow = Math.min(totalRows, Math.ceil((scrollTop + viewHeight) / rowHeight) + bufferRows);

    // 4. Calculate Indices
    const startIndex = startRow * columns;
    const endIndex = Math.min(TOTAL_ITEMS, endRow * columns);

    const visibleItems = allItems.slice(startIndex, endIndex);

    // 5. Calculate Padding to simulate scroll
    const paddingTop = startRow * rowHeight;
    const paddingBottom = (totalRows - endRow) * rowHeight;

    return (
        <div
            className="virtual-scroll-container"
            style={{
                minHeight: '100vh',
                paddingTop: CONTAINER_PADDING + paddingTop,
                paddingBottom: CONTAINER_PADDING + paddingBottom,
                height: '100%'
            }}
        >
            {visibleItems.map((item) => (
                <div key={item} className="virtual-scroll-box">
                    Box {item}
                </div>
            ))}
        </div>
    );
};

export default VirtualScroll;
