/**
 * Notification Utility Module
 * Handles toast notifications
 */

const Notifications = {
    /**
     * Show toast notification
     * @param {string} message - Message to display
     * @param {boolean} isSuccess - Whether it's a success or error message
     */
    showToast(message, isSuccess = true) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toast-message');
        
        if (!toast || !toastMessage) return;
        
        toastMessage.textContent = message;
        toast.className = isSuccess ? 'toast success show' : 'toast error show';
        
        setTimeout(() => {
            toast.className = toast.className.replace('show', '');
        }, 3000);
    }
};

