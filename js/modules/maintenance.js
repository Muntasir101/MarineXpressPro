/**
 * Maintenance Module
 * Handles vessel maintenance scheduling and tracking
 */

const Maintenance = {
    /**
     * Refresh maintenance display
     */
    refresh() {
        this.updateMaintenanceTables();
    },

    /**
     * Update maintenance tables
     */
    updateMaintenanceTables() {
        const upcomingTable = document.getElementById('upcoming-maintenance-table')?.querySelector('tbody');
        const inProgressTable = document.getElementById('inprogress-maintenance-table')?.querySelector('tbody');
        const historyTable = document.getElementById('history-maintenance-table')?.querySelector('tbody');
        
        if (!upcomingTable || !inProgressTable || !historyTable) return;
        
        upcomingTable.innerHTML = '';
        inProgressTable.innerHTML = '';
        historyTable.innerHTML = '';
        
        const tasks = DataManager.getMaintenanceTasks();
        
        tasks.forEach(task => {
            const row = document.createElement('tr');
            
            if (task.status === 'Scheduled') {
                row.innerHTML = `
                    <td>${task.vesselName}</td>
                    <td>${task.type}</td>
                    <td>${task.scheduledDate}</td>
                    <td>${task.duration} days</td>
                    <td><span class="status pending">${task.status}</span></td>
                    <td>
                        <button class="action-btn view-maintenance" data-id="${task.id}" title="View Details"><i class="fas fa-eye"></i></button>
                        <button class="action-btn start-maintenance" data-id="${task.id}" title="Start Maintenance"><i class="fas fa-play"></i></button>
                        <button class="action-btn edit edit-maintenance" data-id="${task.id}" title="Edit Maintenance"><i class="fas fa-edit"></i></button>
                        <button class="action-btn delete" data-id="${task.id}" title="Delete Maintenance"><i class="fas fa-trash"></i></button>
                    </td>
                `;
                upcomingTable.appendChild(row);
            } else if (task.status === 'In Progress') {
                row.innerHTML = `
                    <td>${task.vesselName}</td>
                    <td>${task.type}</td>
                    <td>${task.startDate}</td>
                    <td>${task.estimatedCompletion}</td>
                    <td><span class="status active">${task.status}</span></td>
                    <td>
                        <button class="action-btn view-maintenance" data-id="${task.id}" title="View Details"><i class="fas fa-eye"></i></button>
                        <button class="action-btn complete-maintenance" data-id="${task.id}" title="Complete Maintenance"><i class="fas fa-check"></i></button>
                        <button class="action-btn edit edit-maintenance" data-id="${task.id}" title="Edit Maintenance"><i class="fas fa-edit"></i></button>
                    </td>
                `;
                inProgressTable.appendChild(row);
            } else if (task.status === 'Completed') {
                row.innerHTML = `
                    <td>${task.vesselName}</td>
                    <td>${task.type}</td>
                    <td>${task.completedDate}</td>
                    <td>${task.duration} days</td>
                    <td>$${task.cost.toLocaleString()}</td>
                    <td>
                        <button class="action-btn view-maintenance" data-id="${task.id}" title="View Details"><i class="fas fa-eye"></i></button>
                    </td>
                `;
                historyTable.appendChild(row);
            }
        });
        
        // Add event listeners
        this.attachMaintenanceEventListeners();
    },

    /**
     * View maintenance details
     */
    viewMaintenance(taskId) {
        const task = DataManager.getMaintenanceTaskById(taskId);
        if (!task) return;
        
        const viewModal = document.getElementById('view-maintenance-modal');
        const maintenanceDetails = document.getElementById('maintenance-details');
        
        if (viewModal && maintenanceDetails) {
            maintenanceDetails.innerHTML = `
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Maintenance ID</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${task.id}</p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Vessel</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${task.vesselName}</p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Maintenance Type</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${task.type}</p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Status</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">
                            <span class="status ${Helpers.getStatusClass(task.status)}">${task.status}</span>
                        </p>
                    </div>
                    ${task.scheduledDate ? `
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Scheduled Date</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${task.scheduledDate}</p>
                    </div>
                    ` : ''}
                    ${task.startDate ? `
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Start Date</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${task.startDate}</p>
                    </div>
                    ` : ''}
                    ${task.estimatedCompletion ? `
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Estimated Completion</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${task.estimatedCompletion}</p>
                    </div>
                    ` : ''}
                    ${task.completedDate ? `
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Completed Date</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${task.completedDate}</p>
                    </div>
                    ` : ''}
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Duration (days)</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${task.duration}</p>
                    </div>
                    <div class="form-group">
                        <label style="font-weight: 600; color: var(--dark);">Cost</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">$${task.cost.toLocaleString()}</p>
                    </div>
                    ${task.description ? `
                    <div class="form-group" style="grid-column: 1 / -1;">
                        <label style="font-weight: 600; color: var(--dark);">Description</label>
                        <p style="margin-top: 5px; padding: 10px; background: var(--light); border-radius: 8px;">${task.description}</p>
                    </div>
                    ` : ''}
                </div>
            `;
            viewModal.style.display = 'flex';
        }
    },

    /**
     * Edit maintenance - populate form and open modal
     */
    editMaintenance(taskId) {
        const task = DataManager.getMaintenanceTaskById(taskId);
        if (!task) return;
        
        // Only allow editing if status is Scheduled or In Progress
        if (task.status === 'Completed') {
            Notifications.showToast('Cannot edit completed maintenance tasks!', false);
            return;
        }
        
        const maintenanceModal = document.getElementById('maintenance-modal');
        const modalTitle = document.getElementById('maintenance-modal-title');
        const submitBtn = document.getElementById('maintenance-submit-btn');
        const maintenanceForm = document.getElementById('maintenance-form');
        
        if (maintenanceModal && maintenanceForm) {
            // Set modal title and button text
            if (modalTitle) modalTitle.textContent = 'Edit Maintenance';
            if (submitBtn) submitBtn.innerHTML = '<i class="fas fa-save"></i> Update Maintenance';
            
            // Set hidden maintenance ID
            document.getElementById('maintenance-id').value = task.id;
            
            // Populate form fields
            document.getElementById('maintenance-type').value = task.type;
            document.getElementById('maintenance-date').value = task.scheduledDate || task.startDate || '';
            document.getElementById('maintenance-duration').value = task.duration;
            document.getElementById('maintenance-cost').value = task.cost;
            document.getElementById('maintenance-description').value = task.description || '';
            
            // Populate vessels dropdown
            const vesselSelect = document.getElementById('maintenance-vessel');
            if (vesselSelect) {
                vesselSelect.innerHTML = '<option value="">Select Vessel</option>';
                const vessels = DataManager.getVessels();
                vessels.forEach(vessel => {
                    const option = document.createElement('option');
                    option.value = vessel.id;
                    option.textContent = `${vessel.name} (${vessel.type})`;
                    if (vessel.id === task.vesselId) {
                        option.selected = true;
                    }
                    vesselSelect.appendChild(option);
                });
            }
            
            // Open modal
            maintenanceModal.style.display = 'flex';
        }
    },

    /**
     * Attach event listeners to maintenance action buttons
     */
    attachMaintenanceEventListeners() {
        // View maintenance
        document.querySelectorAll('.action-btn.view-maintenance').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const taskId = e.currentTarget.getAttribute('data-id');
                this.viewMaintenance(taskId);
            });
        });
        
        // Edit maintenance
        document.querySelectorAll('.action-btn.edit-maintenance').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const taskId = e.currentTarget.getAttribute('data-id');
                this.editMaintenance(taskId);
            });
        });
        
        // Start maintenance
        document.querySelectorAll('.start-maintenance').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const taskId = e.currentTarget.getAttribute('data-id');
                const task = DataManager.getMaintenanceTaskById(taskId);
                
                if (task) {
                    const startDate = Helpers.formatDate(new Date());
                    const startDateObj = new Date(startDate);
                    const completionDate = new Date(startDateObj);
                    completionDate.setDate(completionDate.getDate() + task.duration);
                    
                    DataManager.updateMaintenanceTask(taskId, {
                        status: 'In Progress',
                        startDate: startDate,
                        estimatedCompletion: Helpers.formatDate(completionDate)
                    });
                    
                    // Update vessel status
                    DataManager.updateVessel(task.vesselId, { status: 'Maintenance' });
                    
                    this.refresh();
                    Fleet.refresh();
                    Dashboard.refresh();
                    Notifications.showToast('Maintenance started successfully!');
                }
            });
        });
        
        // Complete maintenance
        document.querySelectorAll('.complete-maintenance').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const taskId = e.currentTarget.getAttribute('data-id');
                const task = DataManager.getMaintenanceTaskById(taskId);
                
                if (task) {
                    DataManager.updateMaintenanceTask(taskId, {
                        status: 'Completed',
                        completedDate: Helpers.formatDate(new Date())
                    });
                    
                    // Update vessel status back to Active
                    DataManager.updateVessel(task.vesselId, { status: 'Active' });
                    
                    this.refresh();
                    Fleet.refresh();
                    Dashboard.refresh();
                    Notifications.showToast('Maintenance completed successfully!');
                }
            });
        });
        
        // Delete maintenance
        document.querySelectorAll('.action-btn.delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const taskId = e.currentTarget.getAttribute('data-id');
                if (confirm('Are you sure you want to delete this maintenance task?')) {
                    DataManager.deleteMaintenanceTask(taskId);
                    this.refresh();
                    Notifications.showToast('Maintenance task deleted successfully!');
                }
            });
        });
    },

    /**
     * Handle add/edit maintenance form submission
     */
    handleAddMaintenance(e) {
        e.preventDefault();
        
        const taskId = document.getElementById('maintenance-id').value;
        const isEdit = taskId !== '';
        const vesselId = document.getElementById('maintenance-vessel').value;
        const vessel = DataManager.getVesselById(vesselId);
        
        if (!vessel) return;
        
        const maintenanceData = {
            type: document.getElementById('maintenance-type').value,
            scheduledDate: document.getElementById('maintenance-date').value,
            duration: parseInt(document.getElementById('maintenance-duration').value),
            cost: parseInt(document.getElementById('maintenance-cost').value),
            description: document.getElementById('maintenance-description').value
        };
        
        if (isEdit) {
            // Get existing task to preserve status and dates
            const existingTask = DataManager.getMaintenanceTaskById(taskId);
            if (!existingTask) return;
            
            // Update maintenance task
            const updates = {
                ...maintenanceData,
                vesselId: vesselId,
                vesselName: vessel.name
            };
            
            // Preserve status and dates based on current status
            if (existingTask.status === 'Scheduled') {
                updates.status = 'Scheduled';
                updates.scheduledDate = maintenanceData.scheduledDate;
            } else if (existingTask.status === 'In Progress') {
                updates.status = 'In Progress';
                updates.startDate = existingTask.startDate;
                updates.estimatedCompletion = existingTask.estimatedCompletion;
            }
            
            DataManager.updateMaintenanceTask(taskId, updates);
            
            // Update vessel status if changed
            if (existingTask.vesselId !== vesselId) {
                // Restore old vessel status
                const oldVessel = DataManager.getVesselById(existingTask.vesselId);
                if (oldVessel && oldVessel.status === 'Maintenance') {
                    // Check if vessel has other maintenance tasks
                    const otherTasks = DataManager.getMaintenanceTasks().filter(
                        t => t.vesselId === existingTask.vesselId && t.id !== taskId && 
                        (t.status === 'Scheduled' || t.status === 'In Progress')
                    );
                    if (otherTasks.length === 0) {
                        DataManager.updateVessel(existingTask.vesselId, { status: 'Active' });
                    }
                }
                // Set new vessel to Maintenance
                DataManager.updateVessel(vesselId, { status: 'Maintenance' });
            }
            
            Notifications.showToast('Maintenance updated successfully!');
        } else {
            // Add new maintenance
            const newMaintenance = {
                id: Helpers.generateId('MT'),
                vesselId: vesselId,
                vesselName: vessel.name,
                ...maintenanceData,
                status: 'Scheduled'
            };
            
            // Update vessel status to Maintenance
            DataManager.updateVessel(vesselId, { status: 'Maintenance' });
            
            DataManager.addMaintenanceTask(newMaintenance);
            Notifications.showToast('Maintenance scheduled successfully!');
        }
        
        this.refresh();
        Fleet.refresh();
        Dashboard.refresh();
        
        const maintenanceModal = document.getElementById('maintenance-modal');
        if (maintenanceModal) maintenanceModal.style.display = 'none';
    },

    /**
     * Initialize maintenance module
     */
    init() {
        const addMaintenanceBtn = document.getElementById('add-maintenance-btn');
        const maintenanceModal = document.getElementById('maintenance-modal');
        const viewMaintenanceModal = document.getElementById('view-maintenance-modal');
        const maintenanceForm = document.getElementById('maintenance-form');
        const modalTitle = document.getElementById('maintenance-modal-title');
        const submitBtn = document.getElementById('maintenance-submit-btn');
        
        if (addMaintenanceBtn && maintenanceModal) {
            addMaintenanceBtn.addEventListener('click', () => {
                // Reset form for new maintenance
                if (modalTitle) modalTitle.textContent = 'Schedule Maintenance';
                if (submitBtn) submitBtn.innerHTML = '<i class="fas fa-calendar-check"></i> Schedule Maintenance';
                document.getElementById('maintenance-id').value = '';
                if (maintenanceForm) maintenanceForm.reset();
                
                // Populate vessels dropdown
                const vesselSelect = document.getElementById('maintenance-vessel');
                if (vesselSelect) {
                    vesselSelect.innerHTML = '<option value="">Select Vessel</option>';
                    const vessels = DataManager.getVessels();
                    vessels.forEach(vessel => {
                        if (vessel.status !== 'Maintenance') {
                            const option = document.createElement('option');
                            option.value = vessel.id;
                            option.textContent = `${vessel.name} (${vessel.type})`;
                            vesselSelect.appendChild(option);
                        }
                    });
                }
                
                maintenanceModal.style.display = 'flex';
            });
        }
        
        if (maintenanceForm) {
            maintenanceForm.addEventListener('submit', (e) => this.handleAddMaintenance(e));
        }
        
        // Close modals when clicking outside
        if (maintenanceModal) {
            maintenanceModal.addEventListener('click', (e) => {
                if (e.target === maintenanceModal) {
                    maintenanceModal.style.display = 'none';
                }
            });
        }
        
        if (viewMaintenanceModal) {
            viewMaintenanceModal.addEventListener('click', (e) => {
                if (e.target === viewMaintenanceModal) {
                    viewMaintenanceModal.style.display = 'none';
                }
            });
        }
    }
};

