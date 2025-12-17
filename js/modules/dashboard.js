/**
 * Dashboard Module
 * Handles dashboard display and statistics
 */

const Dashboard = {
    /**
     * Refresh dashboard data
     */
    refresh() {
        const vessels = DataManager.getVessels();
        const cargos = DataManager.getCargos();
        const maintenanceTasks = DataManager.getMaintenanceTasks();

        // Update statistics
        document.getElementById('total-vessels').textContent = vessels.length;
        document.getElementById('total-cargos').textContent = cargos.length;
        document.getElementById('vessels-in-port').textContent = 
            vessels.filter(v => v.location.includes('Port')).length;
        document.getElementById('maintenance-tasks').textContent = 
            maintenanceTasks.filter(m => m.status === 'Scheduled' || m.status === 'In Progress').length;
        
        // Update recent cargos table
        this.updateRecentCargosTable();
    },

    /**
     * Update recent cargos table
     */
    updateRecentCargosTable() {
        const recentCargosTable = document.getElementById('recent-cargos-table').querySelector('tbody');
        recentCargosTable.innerHTML = '';
        
        const cargos = DataManager.getCargos();
        const vessels = DataManager.getVessels();
        const recentCargos = cargos.slice(0, 5);
        
        recentCargos.forEach(cargo => {
            const vessel = vessels.find(v => v.id === cargo.vessel) || { name: 'Not Assigned' };
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${cargo.id}</td>
                <td>${vessel.name}</td>
                <td>${cargo.origin}</td>
                <td>${cargo.destination}</td>
                <td><span class="status ${Helpers.getStatusClass(cargo.status)}">${cargo.status}</span></td>
                <td>
                    <button class="action-btn view-cargo" data-id="${cargo.id}" title="View Details"><i class="fas fa-eye"></i></button>
                    <button class="action-btn edit edit-cargo" data-id="${cargo.id}" title="Edit Cargo"><i class="fas fa-edit"></i></button>
                </td>
            `;
            recentCargosTable.appendChild(row);
        });
        
        // Add event listeners to view buttons
        recentCargosTable.querySelectorAll('.action-btn.view-cargo').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const cargoId = e.currentTarget.getAttribute('data-id');
                // Navigate to cargo section and view
                Navigation.navigateToSection('cargo');
                setTimeout(() => {
                    Cargo.viewCargo(cargoId);
                }, 100);
            });
        });
        
        // Add event listeners to edit buttons
        recentCargosTable.querySelectorAll('.action-btn.edit-cargo').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const cargoId = e.currentTarget.getAttribute('data-id');
                // Navigate to cargo section and edit
                Navigation.navigateToSection('cargo');
                setTimeout(() => {
                    Cargo.editCargo(cargoId);
                }, 100);
            });
        });
    },

    /**
     * Initialize dashboard event listeners
     */
    init() {
        const viewAllBtn = document.getElementById('view-all-btn');
        if (viewAllBtn) {
            viewAllBtn.addEventListener('click', () => {
                Navigation.navigateToSection('cargo');
            });
        }
    }
};

