/**
 * Accounting Data Module
 * Handles Chart of Accounts and Journal Entries
 */

const AccountingData = {
    // Chart of Accounts
    _chartOfAccounts: [
        // Assets
        { code: '1000', name: 'Cash', type: 'Asset', category: 'Current Asset', normalBalance: 'Debit' },
        { code: '1100', name: 'Accounts Receivable', type: 'Asset', category: 'Current Asset', normalBalance: 'Debit' },
        { code: '1200', name: 'Vessels', type: 'Asset', category: 'Fixed Asset', normalBalance: 'Debit' },
        { code: '1300', name: 'Accumulated Depreciation - Vessels', type: 'Asset', category: 'Fixed Asset', normalBalance: 'Credit' },
        
        // Liabilities
        { code: '2000', name: 'Accounts Payable', type: 'Liability', category: 'Current Liability', normalBalance: 'Credit' },
        { code: '2100', name: 'Accrued Expenses', type: 'Liability', category: 'Current Liability', normalBalance: 'Credit' },
        { code: '2200', name: 'Long-term Debt', type: 'Liability', category: 'Long-term Liability', normalBalance: 'Credit' },
        
        // Equity
        { code: '3000', name: 'Capital', type: 'Equity', category: 'Equity', normalBalance: 'Credit' },
        { code: '3100', name: 'Retained Earnings', type: 'Equity', category: 'Equity', normalBalance: 'Credit' },
        
        // Revenue
        { code: '4000', name: 'Freight Revenue', type: 'Revenue', category: 'Operating Revenue', normalBalance: 'Credit' },
        { code: '4100', name: 'Charter Revenue', type: 'Revenue', category: 'Operating Revenue', normalBalance: 'Credit' },
        { code: '4200', name: 'Other Revenue', type: 'Revenue', category: 'Other Revenue', normalBalance: 'Credit' },
        
        // Expenses
        { code: '5000', name: 'Fuel Expense', type: 'Expense', category: 'Operating Expense', normalBalance: 'Debit' },
        { code: '5100', name: 'Maintenance Expense', type: 'Expense', category: 'Operating Expense', normalBalance: 'Debit' },
        { code: '5200', name: 'Port Fees', type: 'Expense', category: 'Operating Expense', normalBalance: 'Debit' },
        { code: '5300', name: 'Crew Wages', type: 'Expense', category: 'Operating Expense', normalBalance: 'Debit' },
        { code: '5400', name: 'Insurance Expense', type: 'Expense', category: 'Operating Expense', normalBalance: 'Debit' },
        { code: '5500', name: 'Depreciation Expense', type: 'Expense', category: 'Operating Expense', normalBalance: 'Debit' },
        { code: '5600', name: 'Other Operating Expenses', type: 'Expense', category: 'Operating Expense', normalBalance: 'Debit' }
    ],

    // Journal Entries
    _journalEntries: [],

    /**
     * Initialize accounting data
     */
    init() {
        const stored = Storage.loadAccountingData();
        if (stored.chartOfAccounts && stored.chartOfAccounts.length > 0) {
            this._chartOfAccounts = stored.chartOfAccounts;
        }
        if (stored.journalEntries && stored.journalEntries.length > 0) {
            this._journalEntries = stored.journalEntries;
        } else {
            // Create initial journal entries for sample data
            this.createInitialEntries();
        }
    },

    /**
     * Create initial journal entries from existing operations
     */
    createInitialEntries() {
        const today = new Date();
        const currentYear = today.getFullYear();
        
        // Sample initial entries
        const initialEntries = [
            {
                id: 'JE-001',
                date: `${currentYear}-01-01`,
                description: 'Initial Capital Investment',
                entries: [
                    { accountCode: '1000', debit: 5000000, credit: 0 },
                    { accountCode: '3000', debit: 0, credit: 5000000 }
                ],
                reference: 'Initial Setup',
                createdBy: 'System'
            }
        ];
        
        this._journalEntries = initialEntries;
        this.saveData();
    },

    /**
     * Get Chart of Accounts
     */
    getChartOfAccounts() {
        return this._chartOfAccounts;
    },

    /**
     * Get account by code
     */
    getAccountByCode(code) {
        return this._chartOfAccounts.find(acc => acc.code === code);
    },

    /**
     * Add account to chart of accounts
     */
    addAccount(account) {
        this._chartOfAccounts.push(account);
        this.saveData();
    },

    /**
     * Get Journal Entries
     */
    getJournalEntries() {
        return this._journalEntries;
    },

    /**
     * Add Journal Entry
     */
    addJournalEntry(entry) {
        // Validate double-entry bookkeeping
        let totalDebits = 0;
        let totalCredits = 0;
        
        entry.entries.forEach(e => {
            totalDebits += e.debit || 0;
            totalCredits += e.credit || 0;
        });
        
        if (Math.abs(totalDebits - totalCredits) > 0.01) {
            throw new Error('Journal entry must balance: Debits must equal Credits');
        }
        
        entry.id = entry.id || Helpers.generateId('JE');
        entry.date = entry.date || Helpers.formatDate(new Date());
        this._journalEntries.push(entry);
        this._journalEntries.sort((a, b) => new Date(a.date) - new Date(b.date));
        this.saveData();
    },

    /**
     * Get account balance
     */
    getAccountBalance(accountCode, asOfDate = null) {
        const account = this.getAccountByCode(accountCode);
        if (!account) return 0;
        
        let balance = 0;
        const entries = asOfDate 
            ? this._journalEntries.filter(e => new Date(e.date) <= new Date(asOfDate))
            : this._journalEntries;
        
        entries.forEach(entry => {
            entry.entries.forEach(e => {
                if (e.accountCode === accountCode) {
                    if (account.normalBalance === 'Debit') {
                        balance += (e.debit || 0) - (e.credit || 0);
                    } else {
                        balance += (e.credit || 0) - (e.debit || 0);
                    }
                }
            });
        });
        
        return balance;
    },

    /**
     * Get all account balances
     */
    getAllAccountBalances(asOfDate = null) {
        const balances = {};
        this._chartOfAccounts.forEach(account => {
            balances[account.code] = {
                account: account,
                balance: this.getAccountBalance(account.code, asOfDate)
            };
        });
        return balances;
    },

    /**
     * Get Trial Balance
     */
    getTrialBalance(asOfDate = null) {
        const balances = this.getAllAccountBalances(asOfDate);
        const trialBalance = {
            accounts: [],
            totalDebits: 0,
            totalCredits: 0
        };
        
        Object.values(balances).forEach(({ account, balance }) => {
            const debit = account.normalBalance === 'Debit' && balance > 0 ? balance : 0;
            const credit = account.normalBalance === 'Credit' && balance > 0 ? balance : 0;
            
            trialBalance.accounts.push({
                code: account.code,
                name: account.name,
                type: account.type,
                debit: debit,
                credit: credit
            });
            
            trialBalance.totalDebits += debit;
            trialBalance.totalCredits += credit;
        });
        
        return trialBalance;
    },

    /**
     * Get Income Statement
     */
    getIncomeStatement(startDate, endDate) {
        const revenueAccounts = this._chartOfAccounts.filter(acc => acc.type === 'Revenue');
        const expenseAccounts = this._chartOfAccounts.filter(acc => acc.type === 'Expense');
        
        let totalRevenue = 0;
        let totalExpenses = 0;
        
        const periodEntries = this._journalEntries.filter(e => {
            const entryDate = new Date(e.date);
            return entryDate >= new Date(startDate) && entryDate <= new Date(endDate);
        });
        
        revenueAccounts.forEach(account => {
            periodEntries.forEach(entry => {
                entry.entries.forEach(e => {
                    if (e.accountCode === account.code) {
                        totalRevenue += (e.credit || 0) - (e.debit || 0);
                    }
                });
            });
        });
        
        expenseAccounts.forEach(account => {
            periodEntries.forEach(entry => {
                entry.entries.forEach(e => {
                    if (e.accountCode === account.code) {
                        totalExpenses += (e.debit || 0) - (e.credit || 0);
                    }
                });
            });
        });
        
        return {
            revenue: totalRevenue,
            expenses: totalExpenses,
            netIncome: totalRevenue - totalExpenses,
            startDate: startDate,
            endDate: endDate
        };
    },

    /**
     * Save data to localStorage
     */
    saveData() {
        Storage.saveAccountingData({
            chartOfAccounts: this._chartOfAccounts,
            journalEntries: this._journalEntries
        });
    }
};

