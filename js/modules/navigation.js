/**
 * Navigation Module
 * Handles navigation between sections and tabs
 */

const Navigation = {
    /**
     * Initialize navigation
     */
    init() {
        this.initSectionNavigation();
        this.initTabNavigation();
        this.initModalHandlers();
    },

    /**
     * Initialize section navigation
     */
    initSectionNavigation() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', function() {
                // Update active nav item
                document.querySelectorAll('.nav-item').forEach(nav => {
                    nav.classList.remove('active');
                });
                this.classList.add('active');
                
                // Show corresponding section
                const sectionId = this.getAttribute('data-section');
                Navigation.navigateToSection(sectionId);
            });
        });
    },

    /**
     * Navigate to a specific section
     */
    navigateToSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        // Update section title
        const sectionTitle = document.getElementById('section-title');
        const navItem = document.querySelector(`[data-section="${sectionId}"] span`);
        if (sectionTitle && navItem) {
            sectionTitle.textContent = navItem.textContent;
        }
        
        // Refresh section data
        this.refreshSectionData(sectionId);
    },

    /**
     * Refresh section data
     */
    refreshSectionData(sectionId) {
        switch(sectionId) {
            case 'dashboard':
                Dashboard.refresh();
                break;
            case 'fleet':
                Fleet.refresh();
                break;
            case 'cargo':
                Cargo.refresh();
                break;
            case 'maintenance':
                Maintenance.refresh();
                break;
            case 'accounting':
                Accounting.refresh();
                break;
        }
    },

    /**
     * Initialize tab navigation
     */
    initTabNavigation() {
        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', function() {
                const tabName = this.getAttribute('data-tab');
                const tabContainer = this.closest('.tabs');
                
                // Update active tab
                tabContainer.querySelectorAll('.tab').forEach(t => {
                    t.classList.remove('active');
                });
                this.classList.add('active');
                
                // Show corresponding tab content
                const tabContentId = `${tabName}-tab`;
                tabContainer.parentElement.querySelectorAll('.tab-content').forEach(content => {
                    content.classList.remove('active');
                });
                const targetContent = document.getElementById(tabContentId);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    },

    /**
     * Initialize modal handlers
     */
    initModalHandlers() {
        const closeModalBtns = document.querySelectorAll('.close-modal');
        const vesselModal = document.getElementById('vessel-modal');
        const viewVesselModal = document.getElementById('view-vessel-modal');
        const viewCargoModal = document.getElementById('view-cargo-modal');
        const editCargoModal = document.getElementById('edit-cargo-modal');
        const viewMaintenanceModal = document.getElementById('view-maintenance-modal');
        const maintenanceModal = document.getElementById('maintenance-modal');
        const journalEntryModal = document.getElementById('journal-entry-modal');
        
        closeModalBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                if (vesselModal) vesselModal.style.display = 'none';
                if (viewVesselModal) viewVesselModal.style.display = 'none';
                if (viewCargoModal) viewCargoModal.style.display = 'none';
                if (editCargoModal) editCargoModal.style.display = 'none';
                if (viewMaintenanceModal) viewMaintenanceModal.style.display = 'none';
                if (maintenanceModal) maintenanceModal.style.display = 'none';
                if (journalEntryModal) journalEntryModal.style.display = 'none';
            });
        });
        
        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === vesselModal) {
                vesselModal.style.display = 'none';
            }
            if (e.target === viewVesselModal) {
                viewVesselModal.style.display = 'none';
            }
            if (e.target === viewCargoModal) {
                viewCargoModal.style.display = 'none';
            }
            if (e.target === editCargoModal) {
                editCargoModal.style.display = 'none';
            }
            if (e.target === viewMaintenanceModal) {
                viewMaintenanceModal.style.display = 'none';
            }
            if (e.target === maintenanceModal) {
                maintenanceModal.style.display = 'none';
            }
            if (e.target === journalEntryModal) {
                journalEntryModal.style.display = 'none';
            }
        });
    }
};

