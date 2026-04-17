/**
 * script.js
 * Logic for updating the epoch time dynamically on the profile card.
 */

document.addEventListener("DOMContentLoaded", () => {
    // Select the time element using the required data-testid
    const timeElement = document.querySelector('[data-testid="test-user-time"]');

    if (!timeElement) {
        console.error("Error: Could not find the element with data-testid='test-user-time'");
        return;
    }

    /**
     * Updates the time element with the current epoch timestamp in milliseconds.
     */
    function updateEpochTime() {
        // Date.now() returns the number of milliseconds since January 1, 1970, 00:00:00 UTC.
        // It provides the exact precise format requested.
        const currentMs = Date.now();
        timeElement.textContent = currentMs;
    }

    // Initialize the timestamp immediately on page load
    updateEpochTime();

    // Setup an interval to update the timestamp regularly
    // 500ms provides visual feedback that the component is "alive" without being overly
    // resource intensive for string updates via JS.
    const intervalId = setInterval(updateEpochTime, 500);

    // Provide a way to clean up if the component were removed dynamically
    // In this context it's global, but it's a good practice
    window.addEventListener("unload", () => {
        clearInterval(intervalId);
    });
});
