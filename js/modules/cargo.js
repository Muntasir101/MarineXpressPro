/**
 * Cargo Operations Module
 * Handles cargo booking, allocation, and load/unload operations
 */

const Cargo = {
    /**
     * Refresh cargo display
     */
    refresh() {
        this.updateCargoDropdowns();
        this.updateCargosTable();
    },

    /**
     * Update cargo dropdowns
     */
    updateCargoDropdowns() {
        const cargoSelect = document.getElementById('cargo-select');
        const cargoOperation = document.getElementById('cargo-operation');
        const cargos = DataManager.getCargos();
        const vessels = DataManager.getVessels();
        
        if (cargoSelect) {
            cargoSelect.innerHTML = '<option value="">Select Cargo</option>';
            cargos.filter(c => !c.vessel).forEach(cargo => {
                const option = document.createElement('option');
                option.value = cargo.id;
                option.textContent = `${cargo.id} (${cargo.type}, ${cargo.origin} to ${cargo.destination})`;
                cargoSelect.appendChild(option);
            });
        }
        
        if (cargoOperation) {
            cargoOperation.innerHTML = '<option value="">Select Cargo</option>';
            cargos.forEach(cargo => {
                const option = document.createElement('option');
                option.value = cargo.id;
                option.textContent = `${cargo.id} (${cargo.type}, ${cargo.origin} to ${cargo.destination})`;
                cargoOperation.appendChild(option);
            });
        }
        
        // Update vessel dropdown
        const vesselSelect = document.getElementById('vessel-select');
        if (vesselSelect) {
            vesselSelect.innerHTML = '<option value="">Select Vessel</option>';
            vessels.filter(v => v.status === 'Active').forEach(vessel => {
                const option = document.createElement('option');
                option.value = vessel.id;
                option.textContent = `${vessel.name} (${vessel.type})`;
                vesselSelect.appendChild(option);
            });
        }
    },

    /**
     * Update cargos table
     */
    updateCargosTable() {
        const cargosTable = document.getElementById('cargos-table')?.querySelector('tbody');
        if (!cargosTable) return;
        
        cargosTable.innerHTML = '';
        
        const cargos = DataManager.getCargos();
        const vessels = DataManager.getVessels();
        
        cargos.forEach(cargo => {
            const vessel = vessels.find(v => v.id === cargo.vessel) || { name: 'Not Assigned' };
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${cargo.id}</td>
                <td>${cargo.type}</td>
                <td>${cargo.weight}</td>
                <td>${cargo.origin}</td>
                <td>${cargo.destination}</td>
                <td><span class="status ${Helpers.getStatusClass(cargo.status)}">${cargo.status}</span></td>
                <td>${vessel.name}</td>
                <td>
                    <button class="action-btn view-cargo" data-id="${cargo.id}" title="View Details"><i class="fas fa-eye"></i></button>
                    <button class="action-btn edit edit-cargo" data-id="${cargo.id}" title="Edit Cargo"><i class="fas fa-edit"></i></button>
                    <button class="action-btn delete" data-id="${cargo.id}" title="Delete Cargo"><i class="fas fa-trash"></i></button>
                </td>
            `;
            cargosTable.appendChild(row);
        });
        
        // Add event listeners to view buttons
        cargosTable.querySelectorAll('.action-btn.view-cargo').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const cargoId = e.currentTarget.getAttribute('data-id');
                this.viewCargo(cargoId);
            });
        });
        
        // Add event listeners to edit buttons
        cargosTable.querySelectorAll('.action-btn.edit-cargo').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const cargoId = e.currentTarget.getAttribute('data-id');
                this.editCargo(cargoId);
            });
        });
        
        // Add event listeners to delete buttons
        cargosTable.querySelectorAll('.action-btn.delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const cargoId = e.currentTarget.getAttribute('data-id');
                if (confirm('Are you sure you want to delete this cargo?')) {
                    DataManager.deleteCargo(cargoId);
                    this.refresh();
                    Dashboard.refresh();
                    Notifications.showToast('Cargo deleted successfully!');
                }
            });
        });
    },

    /**
     * Handle cargo booking
     */
    handleBookCargo(e) {
        e.preventDefault();
        
        const newCargo = {
            id: Helpers.generateId('CG'),
            type: document.getElementById('cargo-type').value,
            weight: parseInt(document.getElementById('weight').value),
            origin: document.getElementById('origin').value,
            destination: document.getElementById('destination').value,
            status: 'Booked',
            vessel: null
        };
        
        DataManager.addCargo(newCargo);
        this.refresh();
        Dashboard.refresh();
        
        const bookingForm = document.getElementById('booking-form');
        if (bookingForm) bookingForm.reset();
        
        Notifications.showToast('Cargo booked successfully!');
    },

    /**
     * Handle cargo allocation
     */
    handleAllocateCargo(e) {
        e.preventDefault();
        
        const cargoId = document.getElementById('cargo-select').value;
        const vesselId = document.getElementById('vessel-select').value;
        const loadingDate = document.getElementById('loading-date').value;
        const estimatedArrival = document.getElementById('estimated-arrival').value;
        
        const cargo = DataManager.getCargoById(cargoId);
        const vessel = DataManager.getVesselById(vesselId);
        
        if (cargo && vessel) {
            DataManager.updateCargo(cargoId, {
                vessel: vesselId,
                status: 'Loading',
                loadingDate: loadingDate,
                estimatedArrival: estimatedArrival
            });
            
            this.refresh();
            Notifications.showToast(`Cargo allocated to ${vessel.name} successfully!`);
        }
    },

    /**
     * Handle load/unload operation
     */
    handleSaveOperation(e) {
        e.preventDefault();
        
        const cargoId = document.getElementById('cargo-operation').value;
        const operationType = document.getElementById('operation-type').value;
        const operationDate = document.getElementById('operation-date').value;
        const operationStatus = document.getElementById('operation-status').value;
        
        const cargo = DataManager.getCargoById(cargoId);
        
        if (cargo) {
            const updates = {};
            
            if (operationType === 'Loading') {
                updates.loadingDate = operationDate;
                if (operationStatus === 'Completed') {
                    updates.status = 'In Transit';
                }
            } else {
                updates.unloadingDate = operationDate;
                if (operationStatus === 'Completed') {
                    updates.status = 'Delivered';
                }
            }
            
            DataManager.updateCargo(cargoId, updates);
            this.refresh();
            Notifications.showToast(`Operation ${operationType.toLowerCase()} status updated successfully!`);
        }
    },

    /**
     * View cargo details
     */
    viewCargo(cargoId) {
        const cargo = DataManager.getCargoById(cargoId);
        if (!cargo) return;
        
        const viewModal = document.getElementById('view-cargo-modal');
        const cargoDetails = document.getElementById('cargo-details');
        const vessels = DataManager.getVessels();
        const vessel = vessels.find(v => v.id === cargo.vessel) || { name: 'Not Assigned' };
        
        if (viewModal && cargoDetails) {
            cargoDetails.innerHTML = `
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Cargo ID</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${cargo.id}</p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Cargo Type</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${cargo.type}</p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Weight (tons)</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${cargo.weight}</p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Status</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">
                            <span class="status ${Helpers.getStatusClass(cargo.status)}">${cargo.status}</span>
                        </p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Origin</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${cargo.origin}</p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Destination</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${cargo.destination}</p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Assigned Vessel</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${vessel.name}</p>
                    </div>
                    ${cargo.loadingDate ? `
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Loading Date</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${cargo.loadingDate}</p>
                    </div>
                    ` : ''}
                    ${cargo.estimatedArrival ? `
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Estimated Arrival</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${cargo.estimatedArrival}</p>
                    </div>
                    ` : ''}
                    ${cargo.unloadingDate ? `
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Unloading Date</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${cargo.unloadingDate}</p>
                    </div>
                    ` : ''}
                </div>
            `;
            viewModal.style.display = 'flex';
        }
    },

    /**
     * Edit cargo - populate form and open modal
     */
    editCargo(cargoId) {
        const cargo = DataManager.getCargoById(cargoId);
        if (!cargo) return;
        
        const editModal = document.getElementById('edit-cargo-modal');
        const editForm = document.getElementById('edit-cargo-form');
        
        if (editModal && editForm) {
            // Set hidden cargo ID
            document.getElementById('edit-cargo-id').value = cargo.id;
            
            // Populate form fields
            document.getElementById('edit-cargo-type').value = cargo.type;
            document.getElementById('edit-weight').value = cargo.weight;
            document.getElementById('edit-origin').value = cargo.origin;
            document.getElementById('edit-destination').value = cargo.destination;
            document.getElementById('edit-cargo-status').value = cargo.status;
            
            // Open modal
            editModal.style.display = 'flex';
        }
    },

    /**
     * Handle edit cargo form submission
     */
    handleEditCargo(e) {
        e.preventDefault();
        
        const cargoId = document.getElementById('edit-cargo-id').value;
        
        const cargoData = {
            type: document.getElementById('edit-cargo-type').value,
            weight: parseInt(document.getElementById('edit-weight').value),
            origin: document.getElementById('edit-origin').value,
            destination: document.getElementById('edit-destination').value,
            status: document.getElementById('edit-cargo-status').value
        };
        
        DataManager.updateCargo(cargoId, cargoData);
        this.refresh();
        Dashboard.refresh();
        
        const editModal = document.getElementById('edit-cargo-modal');
        if (editModal) editModal.style.display = 'none';
        
        Notifications.showToast('Cargo updated successfully!');
    },

    /**
     * Handle add cargo button click
     */
    handleAddCargoClick() {
        // Ensure we're on the cargo section
        const cargoSection = document.getElementById('cargo');
        const isCargoActive = cargoSection?.classList.contains('active');
        
        if (!isCargoActive) {
            // Navigate to cargo section first
            Navigation.navigateToSection('cargo');
            // Wait for navigation to complete
            setTimeout(() => this.switchToBookingTab(), 50);
        } else {
            // Already on cargo section, just switch tab
            this.switchToBookingTab();
        }
    },

    /**
     * Switch to booking tab and reset form
     */
    switchToBookingTab() {
        const cargoSection = document.getElementById('cargo');
        if (!cargoSection) return;
        
        // Find the tabs container within the cargo section
        const tabsContainer = cargoSection.querySelector('.tabs');
        if (!tabsContainer) return;
        
        // Switch to booking tab
        const bookingTab = tabsContainer.querySelector('[data-tab="booking"]');
        if (bookingTab) {
            // Remove active from all tabs in this container
            tabsContainer.querySelectorAll('.tab').forEach(tab => {
                tab.classList.remove('active');
            });
            
            // Remove active from all tab contents in cargo section
            cargoSection.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Activate booking tab
            bookingTab.classList.add('active');
            const bookingTabContent = document.getElementById('booking-tab');
            if (bookingTabContent) {
                bookingTabContent.classList.add('active');
            }
            
            // Reset booking form
            const bookingForm = document.getElementById('booking-form');
            if (bookingForm) {
                bookingForm.reset();
            }
            
            // Scroll to top of form
            if (bookingTabContent) {
                bookingTabContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    },

    /**
     * Initialize cargo module
     */
    init() {
        const bookingForm = document.getElementById('booking-form');
        const allocationForm = document.getElementById('allocation-form');
        const operationForm = document.getElementById('operation-form');
        const editCargoForm = document.getElementById('edit-cargo-form');
        const addCargoBtn = document.getElementById('add-cargo-btn');
        const viewCargoModal = document.getElementById('view-cargo-modal');
        const editCargoModal = document.getElementById('edit-cargo-modal');
        
        if (bookingForm) {
            bookingForm.addEventListener('submit', (e) => this.handleBookCargo(e));
        }
        
        if (allocationForm) {
            allocationForm.addEventListener('submit', (e) => this.handleAllocateCargo(e));
        }
        
        if (operationForm) {
            operationForm.addEventListener('submit', (e) => this.handleSaveOperation(e));
        }
        
        if (editCargoForm) {
            editCargoForm.addEventListener('submit', (e) => this.handleEditCargo(e));
        }
        
        if (addCargoBtn) {
            addCargoBtn.addEventListener('click', () => this.handleAddCargoClick());
        }
        
        // Close modals when clicking outside
        if (viewCargoModal) {
            viewCargoModal.addEventListener('click', (e) => {
                if (e.target === viewCargoModal) {
                    viewCargoModal.style.display = 'none';
                }
            });
        }
        
        if (editCargoModal) {
            editCargoModal.addEventListener('click', (e) => {
                if (e.target === editCargoModal) {
                    editCargoModal.style.display = 'none';
                }
            });
        }
    }
};

