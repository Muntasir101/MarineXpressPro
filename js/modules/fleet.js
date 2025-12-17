/**
 * Fleet Management Module
 * Handles vessel fleet operations
 */

const Fleet = {
    /**
     * Refresh fleet display
     */
    refresh() {
        const searchTerm = document.getElementById('vessel-search')?.value.toLowerCase() || '';
        const typeFilter = document.getElementById('vessel-type-filter')?.value || '';
        const statusFilter = document.getElementById('vessel-status-filter')?.value || '';
        
        const vessels = DataManager.getVessels();
        
        // Filter vessels
        const filteredVessels = vessels.filter(vessel => {
            const matchesSearch = vessel.name.toLowerCase().includes(searchTerm);
            const matchesType = typeFilter ? vessel.type === typeFilter : true;
            const matchesStatus = statusFilter ? vessel.status === statusFilter : true;
            
            return matchesSearch && matchesType && matchesStatus;
        });
        
        // Update vessels table
        this.updateVesselsTable(filteredVessels);
    },

    /**
     * Update vessels table
     */
    updateVesselsTable(vessels) {
        const vesselsTable = document.getElementById('vessels-table')?.querySelector('tbody');
        if (!vesselsTable) return;
        
        vesselsTable.innerHTML = '';
        
        vessels.forEach(vessel => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${vessel.name}</td>
                <td>${vessel.type}</td>
                <td>${vessel.year}</td>
                <td>${vessel.capacity.toLocaleString()}</td>
                <td>${vessel.location}</td>
                <td><span class="status ${Helpers.getStatusClass(vessel.status)}">${vessel.status}</span></td>
                <td>
                    <button class="action-btn view-vessel" data-id="${vessel.id}" title="View Details"><i class="fas fa-eye"></i></button>
                    <button class="action-btn edit edit-vessel" data-id="${vessel.id}" title="Edit Vessel"><i class="fas fa-edit"></i></button>
                    <button class="action-btn delete" data-id="${vessel.id}" title="Delete Vessel"><i class="fas fa-trash"></i></button>
                </td>
            `;
            vesselsTable.appendChild(row);
        });
        
        // Add event listeners to view buttons
        vesselsTable.querySelectorAll('.action-btn.view-vessel').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const vesselId = e.currentTarget.getAttribute('data-id');
                this.viewVessel(vesselId);
            });
        });
        
        // Add event listeners to edit buttons
        vesselsTable.querySelectorAll('.action-btn.edit-vessel').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const vesselId = e.currentTarget.getAttribute('data-id');
                this.editVessel(vesselId);
            });
        });
        
        // Add event listeners to delete buttons
        vesselsTable.querySelectorAll('.action-btn.delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const vesselId = e.currentTarget.getAttribute('data-id');
                if (confirm('Are you sure you want to delete this vessel?')) {
                    DataManager.deleteVessel(vesselId);
                    this.refresh();
                    Dashboard.refresh();
                    Notifications.showToast('Vessel deleted successfully!');
                }
            });
        });
    },

    /**
     * View vessel details
     */
    viewVessel(vesselId) {
        const vessel = DataManager.getVesselById(vesselId);
        if (!vessel) return;
        
        const viewModal = document.getElementById('view-vessel-modal');
        const vesselDetails = document.getElementById('vessel-details');
        
        if (viewModal && vesselDetails) {
            vesselDetails.innerHTML = `
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Vessel ID</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${vessel.id}</p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Vessel Name</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${vessel.name}</p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Vessel Type</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${vessel.type}</p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Year Built</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${vessel.year}</p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Capacity (TEU)</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${vessel.capacity.toLocaleString()}</p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Flag</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${vessel.flag || 'N/A'}</p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Current Location</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${vessel.location}</p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Status</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">
                            <span class="status ${Helpers.getStatusClass(vessel.status)}">${vessel.status}</span>
                        </p>
                    </div>
                </div>
            `;
            viewModal.style.display = 'flex';
        }
    },

    /**
     * Edit vessel - populate form and open modal
     */
    editVessel(vesselId) {
        const vessel = DataManager.getVesselById(vesselId);
        if (!vessel) return;
        
        const vesselModal = document.getElementById('vessel-modal');
        const modalTitle = document.getElementById('vessel-modal-title');
        const submitBtn = document.getElementById('vessel-submit-btn');
        const vesselForm = document.getElementById('vessel-form');
        
        if (vesselModal && vesselForm) {
            // Set modal title and button text
            if (modalTitle) modalTitle.textContent = 'Edit Vessel';
            if (submitBtn) submitBtn.innerHTML = '<i class="fas fa-save"></i> Update Vessel';
            
            // Set hidden vessel ID
            document.getElementById('vessel-id').value = vessel.id;
            
            // Populate form fields
            document.getElementById('vessel-name').value = vessel.name;
            document.getElementById('vessel-type').value = vessel.type;
            document.getElementById('year-built').value = vessel.year;
            document.getElementById('capacity').value = vessel.capacity;
            document.getElementById('flag').value = vessel.flag || '';
            document.getElementById('current-location').value = vessel.location;
            document.getElementById('vessel-status').value = vessel.status;
            
            // Open modal
            vesselModal.style.display = 'flex';
        }
    },

    /**
     * Handle add/edit vessel form submission
     */
    handleAddVessel(e) {
        e.preventDefault();
        
        const vesselId = document.getElementById('vessel-id').value;
        const isEdit = vesselId !== '';
        
        const vesselData = {
            name: document.getElementById('vessel-name').value,
            type: document.getElementById('vessel-type').value,
            year: parseInt(document.getElementById('year-built').value),
            capacity: parseInt(document.getElementById('capacity').value),
            flag: document.getElementById('flag').value,
            location: document.getElementById('current-location').value,
            status: document.getElementById('vessel-status').value
        };
        
        if (isEdit) {
            // Update existing vessel
            DataManager.updateVessel(vesselId, vesselData);
            Notifications.showToast('Vessel updated successfully!');
        } else {
            // Add new vessel
            const newVessel = {
                id: Helpers.generateId('VS'),
                ...vesselData
            };
            DataManager.addVessel(newVessel);
            Notifications.showToast('Vessel registered successfully!');
        }
        
        this.refresh();
        Dashboard.refresh();
        
        const vesselModal = document.getElementById('vessel-modal');
        if (vesselModal) vesselModal.style.display = 'none';
    },

    /**
     * Initialize fleet module
     */
    init() {
        const addVesselBtn = document.getElementById('add-vessel-btn');
        const vesselModal = document.getElementById('vessel-modal');
        const viewVesselModal = document.getElementById('view-vessel-modal');
        const vesselForm = document.getElementById('vessel-form');
        const searchBtn = document.getElementById('search-vessels-btn');
        const modalTitle = document.getElementById('vessel-modal-title');
        const submitBtn = document.getElementById('vessel-submit-btn');
        
        if (addVesselBtn && vesselModal) {
            addVesselBtn.addEventListener('click', () => {
                // Reset form for new vessel
                if (modalTitle) modalTitle.textContent = 'Register New Vessel';
                if (submitBtn) submitBtn.innerHTML = '<i class="fas fa-save"></i> Register Vessel';
                document.getElementById('vessel-id').value = '';
                if (vesselForm) vesselForm.reset();
                vesselModal.style.display = 'flex';
            });
        }
        
        if (vesselForm) {
            vesselForm.addEventListener('submit', (e) => this.handleAddVessel(e));
        }
        
        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.refresh());
        }
        
        // Close modals when clicking outside
        if (vesselModal) {
            vesselModal.addEventListener('click', (e) => {
                if (e.target === vesselModal) {
                    vesselModal.style.display = 'none';
                }
            });
        }
        
        if (viewVesselModal) {
            viewVesselModal.addEventListener('click', (e) => {
                if (e.target === viewVesselModal) {
                    viewVesselModal.style.display = 'none';
                }
            });
        }
    }
};

