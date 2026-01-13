import { useState, useEffect, useRef } from 'react';
import './InfiniteScroll.css';

const InfiniteScroll = () => {
    // Constants defining the initial load size and total dataset size
    const initialVisibleCount = 100;
    const totalBoxes = 100000;
    // Generate a large dataset of items to simulate a real-world scenario (e.g., API response)
    const allItems = new Array(totalBoxes).fill(0).map((_, index) => index + 1);

    // State to keep track of how many items are currently visible
    // 'isLoading' tracks the fetching status to display a loading indicator
    const [visibleCount, setVisibleCount] = useState(initialVisibleCount);
    const [isLoading, setIsLoading] = useState(false);
    // Refs used for direct DOM access (sentinel) and mutable state (loading flag) that doesn't trigger re-renders
    const loaderRef = useRef<HTMLDivElement>(null);
    const loadingRef = useRef(false);

    /*
     * useEffect hook to set up the IntersectionObserver.
     * The observer detects when the 'loaderRef' element (sentinel) enters the viewport.
     * If supported, it triggers loading more items. Falls back to a scroll event listener for older browsers.
     */
    useEffect(() => {
        // Check if IntersectionObserver is supported
        if (typeof IntersectionObserver !== 'undefined') {
            const observer = new IntersectionObserver((entries) => {
                const target = entries[0];

                // If the sentinel is intersecting (visible) and we are not currently loading
                if (target.isIntersecting && !loadingRef.current) {
                    loadingRef.current = true;
                    setIsLoading(true);

                    // Simulate a network request or data processing delay
                    setTimeout(() => {
                        setVisibleCount((prev) => Math.min(prev + initialVisibleCount, allItems.length));
                        loadingRef.current = false;
                        setIsLoading(false);
                    }, 1000);
                }
            }, {
                root: null, // viewport is the root
                rootMargin: '20px', // trigger slightly before the element is fully visible
                threshold: 1.0
            });

            if (loaderRef.current) {
                observer.observe(loaderRef.current);
            }

            // Cleanup observer on component unmount
            return () => {
                if (loaderRef.current) {
                    observer.unobserve(loaderRef.current);
                }
            };
        } else {
            // Fallback for older browsers
            const handleScroll = () => {
                const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
                // Check if we are near the bottom of the page
                if (scrollTop + clientHeight >= scrollHeight - 20 && !loadingRef.current) {
                    loadingRef.current = true;
                    setIsLoading(true);
                    setTimeout(() => {
                        setVisibleCount((prev) => Math.min(prev + initialVisibleCount, allItems.length));
                        loadingRef.current = false;
                        setIsLoading(false);
                    }, 1000);
                }
            };

            window.addEventListener('scroll', handleScroll);
            // Clean up scroll event listener
            return () => window.removeEventListener('scroll', handleScroll);
        }
    }, [allItems.length]);

    // Slice the master dataset to get only the items that should be currently displayed
    const visibleItems = allItems.slice(0, visibleCount);

    return (
        <div className="infinite-scroll-container">
            {visibleItems.map((item) => (
                <div key={item} className="scroll-box">
                    Box {item}
                </div>
            ))}
            {/* Sentinel element to trigger loading more items. 
                When this element comes into view, the IntersectionObserver callback is fired. */}
            {visibleCount < allItems.length && (
                <div ref={loaderRef} style={{ width: '100%', height: '20px', background: 'transparent' }} />
            )}
            {isLoading && <div className="loading-indicator">Loading more items...</div>}
        </div>
    );
};

export default InfiniteScroll;
