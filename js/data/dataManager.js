/**
 * Data Manager Module
 * Centralized data management for the application
 */

const DataManager = {
    // Default data
    _vessels: [
        { id: 'VS-001', name: 'Atlantic Star', type: 'Container Ship', year: 2018, capacity: 15000, location: 'Pacific Ocean', status: 'Active' },
        { id: 'VS-002', name: 'Pacific Carrier', type: 'Container Ship', year: 2015, capacity: 12500, location: 'Rotterdam Port', status: 'Maintenance' },
        { id: 'VS-003', name: 'Mediterranean Voyager', type: 'Bulk Carrier', year: 2019, capacity: 8000, location: 'Atlantic Ocean', status: 'Active' },
        { id: 'VS-004', name: 'Indian Ocean', type: 'Tanker', year: 2016, capacity: 18000, location: 'Mumbai Port', status: 'Inactive' }
    ],

    _cargos: [
        { id: 'CG-7892', type: 'Container', weight: 120, origin: 'Shanghai', destination: 'Los Angeles', status: 'In Transit', vessel: 'VS-001' },
        { id: 'CG-6541', type: 'Container', weight: 85, origin: 'Rotterdam', destination: 'Singapore', status: 'Loading', vessel: 'VS-002' },
        { id: 'CG-3218', type: 'Bulk', weight: 150, origin: 'Hamburg', destination: 'New York', status: 'In Transit', vessel: 'VS-003' },
        { id: 'CG-9876', type: 'Liquid', weight: 200, origin: 'Dubai', destination: 'Mumbai', status: 'Unloading', vessel: 'VS-004' }
    ],

    _maintenanceTasks: [
        { id: 'MT-001', vesselId: 'VS-002', vesselName: 'Pacific Carrier', type: 'Engine Overhaul', scheduledDate: '2023-10-15', duration: 14, status: 'Scheduled', cost: 125000 },
        { id: 'MT-002', vesselId: 'VS-004', vesselName: 'Indian Ocean', type: 'Hull Cleaning', scheduledDate: '2023-10-20', duration: 3, status: 'Scheduled', cost: 25000 },
        { id: 'MT-003', vesselId: 'VS-001', vesselName: 'Atlantic Star', type: 'Navigation System Upgrade', startDate: '2023-10-05', estimatedCompletion: '2023-10-12', duration: 7, status: 'In Progress', cost: 85000 }
    ],

    _accountingData: {
        revenue: {
            'VS-001': { Q1: 325400, Q2: 356800, Q3: 372500, Q4: 395200 },
            'VS-002': { Q1: 285700, Q2: 302500, Q3: 315300, Q4: 328100 },
            'VS-003': { Q1: 198500, Q2: 210300, Q3: 225400, Q4: 232800 }
        },
        expenses: {
            fuel: { Q1: 285400, Q2: 296800, Q3: 312500, Q4: 325200 },
            maintenance: { Q1: 85700, Q2: 92500, Q3: 105300, Q4: 88100 },
            portFees: { Q1: 68500, Q2: 70300, Q3: 75400, Q4: 72800 },
            crew: { Q1: 120500, Q2: 125300, Q3: 130400, Q4: 132800 }
        }
    },

    /**
     * Initialize data from localStorage or use defaults
     */
    init() {
        const stored = Storage.loadData();
        if (stored.vessels.length > 0) this._vessels = stored.vessels;
        if (stored.cargos.length > 0) this._cargos = stored.cargos;
        if (stored.maintenanceTasks.length > 0) this._maintenanceTasks = stored.maintenanceTasks;
        if (stored.accountingData) this._accountingData = stored.accountingData;
    },

    // Vessels methods
    getVessels() {
        return this._vessels;
    },

    addVessel(vessel) {
        this._vessels.push(vessel);
        Storage.saveData();
    },

    updateVessel(vesselId, updates) {
        const index = this._vessels.findIndex(v => v.id === vesselId);
        if (index !== -1) {
            this._vessels[index] = { ...this._vessels[index], ...updates };
            Storage.saveData();
        }
    },

    deleteVessel(vesselId) {
        this._vessels = this._vessels.filter(v => v.id !== vesselId);
        Storage.saveData();
    },

    getVesselById(vesselId) {
        return this._vessels.find(v => v.id === vesselId);
    },

    // Cargos methods
    getCargos() {
        return this._cargos;
    },

    addCargo(cargo) {
        this._cargos.push(cargo);
        Storage.saveData();
    },

    updateCargo(cargoId, updates) {
        const index = this._cargos.findIndex(c => c.id === cargoId);
        if (index !== -1) {
            this._cargos[index] = { ...this._cargos[index], ...updates };
            Storage.saveData();
        }
    },

    deleteCargo(cargoId) {
        this._cargos = this._cargos.filter(c => c.id !== cargoId);
        Storage.saveData();
    },

    getCargoById(cargoId) {
        return this._cargos.find(c => c.id === cargoId);
    },

    // Maintenance methods
    getMaintenanceTasks() {
        return this._maintenanceTasks;
    },

    addMaintenanceTask(task) {
        this._maintenanceTasks.push(task);
        Storage.saveData();
    },

    updateMaintenanceTask(taskId, updates) {
        const index = this._maintenanceTasks.findIndex(t => t.id === taskId);
        if (index !== -1) {
            this._maintenanceTasks[index] = { ...this._maintenanceTasks[index], ...updates };
            Storage.saveData();
        }
    },

    deleteMaintenanceTask(taskId) {
        this._maintenanceTasks = this._maintenanceTasks.filter(t => t.id !== taskId);
        Storage.saveData();
    },

    getMaintenanceTaskById(taskId) {
        return this._maintenanceTasks.find(t => t.id === taskId);
    },

    // Accounting methods
    getAccountingData() {
        return this._accountingData;
    }
};

