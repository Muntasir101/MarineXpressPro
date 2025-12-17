/**
 * Main Application Entry Point
 * Initializes all modules and starts the application
 */

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize data manager
    DataManager.init();
    
    // Initialize accounting data
    AccountingData.init();
    
    // Initialize all modules
    Navigation.init();
    Dashboard.init();
    Fleet.init();
    Cargo.init();
    Maintenance.init();
    Accounting.init();
    
    // Load initial dashboard
    Dashboard.refresh();
    
    console.log('MarineMaster Pro application initialized successfully!');
});

