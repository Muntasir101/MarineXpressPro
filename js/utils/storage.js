/**
 * Storage Utility Module
 * Handles localStorage operations for the application
 */

const Storage = {
    /**
     * Save data to localStorage
     */
    saveData() {
        const data = {
            vessels: DataManager.getVessels(),
            cargos: DataManager.getCargos(),
            maintenanceTasks: DataManager.getMaintenanceTasks(),
            accountingData: DataManager.getAccountingData()
        };
        
        localStorage.setItem('vessels', JSON.stringify(data.vessels));
        localStorage.setItem('cargos', JSON.stringify(data.cargos));
        localStorage.setItem('maintenanceTasks', JSON.stringify(data.maintenanceTasks));
        localStorage.setItem('accountingData', JSON.stringify(data.accountingData));
    },

    /**
     * Load data from localStorage
     */
    loadData() {
        const vessels = JSON.parse(localStorage.getItem('vessels')) || [];
        const cargos = JSON.parse(localStorage.getItem('cargos')) || [];
        const maintenanceTasks = JSON.parse(localStorage.getItem('maintenanceTasks')) || [];
        const accountingData = JSON.parse(localStorage.getItem('accountingData')) || null;

        return { vessels, cargos, maintenanceTasks, accountingData };
    },

    /**
     * Save accounting data to localStorage
     */
    saveAccountingData(data) {
        localStorage.setItem('chartOfAccounts', JSON.stringify(data.chartOfAccounts));
        localStorage.setItem('journalEntries', JSON.stringify(data.journalEntries));
    },

    /**
     * Load accounting data from localStorage
     */
    loadAccountingData() {
        const chartOfAccounts = JSON.parse(localStorage.getItem('chartOfAccounts')) || null;
        const journalEntries = JSON.parse(localStorage.getItem('journalEntries')) || null;
        return { chartOfAccounts, journalEntries };
    }
};

