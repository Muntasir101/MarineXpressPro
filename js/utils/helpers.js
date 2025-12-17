/**
 * Helper Utility Module
 * Common utility functions
 */

const Helpers = {
    /**
     * Generate unique ID with prefix
     * @param {string} prefix - Prefix for the ID (e.g., 'VS', 'CG', 'MT')
     * @returns {string} Generated ID
     */
    generateId(prefix) {
        return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
    },

    /**
     * Format date to YYYY-MM-DD
     * @param {Date} date - Date object
     * @returns {string} Formatted date string
     */
    formatDate(date) {
        return date.toISOString().split('T')[0];
    },

    /**
     * Get status class name for CSS
     * @param {string} status - Status string
     * @returns {string} CSS class name
     */
    getStatusClass(status) {
        return status.toLowerCase().replace(' ', '-');
    }
};

