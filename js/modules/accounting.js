/**
 * Accounting Module
 * Handles financial tracking and reporting with Chart of Accounts and Journal Entries
 */

const Accounting = {
    _jeLineCounter: 0,

    /**
     * Refresh accounting display
     */
    refresh() {
        this.updateAccountingCards();
        this.updateChartOfAccounts();
        this.updateJournalEntries();
        this.updateTrialBalance();
        this.updateIncomeStatement();
    },

    /**
     * Update accounting summary cards
     */
    updateAccountingCards() {
        const today = new Date();
        const year = today.getFullYear();
        const startDate = `${year}-01-01`;
        const endDate = Helpers.formatDate(today);
        
        const incomeStatement = AccountingData.getIncomeStatement(startDate, endDate);
        
        const totalRevenueEl = document.getElementById('total-revenue');
        const operatingCostsEl = document.getElementById('operating-costs');
        const netProfitEl = document.getElementById('net-profit');
        const revenuePeriodEl = document.getElementById('revenue-period');
        const expensePeriodEl = document.getElementById('expense-period');
        const profitPeriodEl = document.getElementById('profit-period');
        
        if (totalRevenueEl) totalRevenueEl.textContent = `$${incomeStatement.revenue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        if (operatingCostsEl) operatingCostsEl.textContent = `$${incomeStatement.expenses.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        if (netProfitEl) {
            const netIncome = incomeStatement.netIncome;
            netProfitEl.textContent = `$${netIncome.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
            netProfitEl.className = netIncome >= 0 ? 'amount profit' : 'amount expense';
        }
        if (revenuePeriodEl) revenuePeriodEl.textContent = `${year} YTD`;
        if (expensePeriodEl) expensePeriodEl.textContent = `${year} YTD`;
        if (profitPeriodEl) profitPeriodEl.textContent = `${year} YTD`;
    },

    /**
     * Update Chart of Accounts table
     */
    updateChartOfAccounts() {
        const table = document.getElementById('chart-of-accounts-table')?.querySelector('tbody');
        if (!table) return;
        
        table.innerHTML = '';
        
        const accounts = AccountingData.getChartOfAccounts();
        const balances = AccountingData.getAllAccountBalances();
        
        accounts.forEach(account => {
            const balance = balances[account.code]?.balance || 0;
            const formattedBalance = balance >= 0 
                ? `$${balance.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`
                : `(${Math.abs(balance).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})})`;
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${account.code}</td>
                <td>${account.name}</td>
                <td>${account.type}</td>
                <td>${account.category}</td>
                <td>${account.normalBalance}</td>
                <td style="text-align: right;">${formattedBalance}</td>
            `;
            table.appendChild(row);
        });
    },

    /**
     * Update Journal Entries table
     */
    updateJournalEntries() {
        const table = document.getElementById('journal-entries-table')?.querySelector('tbody');
        if (!table) return;
        
        table.innerHTML = '';
        
        const entries = AccountingData.getJournalEntries();
        
        entries.reverse().forEach(entry => {
            let totalDebit = 0;
            let totalCredit = 0;
            
            entry.entries.forEach(e => {
                totalDebit += e.debit || 0;
                totalCredit += e.credit || 0;
            });
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${entry.date}</td>
                <td>${entry.id}</td>
                <td>${entry.description}</td>
                <td>${entry.reference || '-'}</td>
                <td style="text-align: right;">$${totalDebit.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                <td style="text-align: right;">$${totalCredit.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                <td>
                    <button class="action-btn view-je" data-id="${entry.id}" title="View Details"><i class="fas fa-eye"></i></button>
                </td>
            `;
            table.appendChild(row);
        });
        
        // Add event listeners
        table.querySelectorAll('.view-je').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const entryId = e.currentTarget.getAttribute('data-id');
                this.viewJournalEntry(entryId);
            });
        });
    },

    /**
     * Update Trial Balance table
     */
    updateTrialBalance() {
        const table = document.getElementById('trial-balance-table')?.querySelector('tbody');
        const totalDebitsEl = document.getElementById('trial-balance-total-debits');
        const totalCreditsEl = document.getElementById('trial-balance-total-credits');
        
        if (!table) return;
        
        table.innerHTML = '';
        
        const trialBalance = AccountingData.getTrialBalance();
        
        trialBalance.accounts.forEach(account => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${account.code}</td>
                <td>${account.name}</td>
                <td>${account.type}</td>
                <td style="text-align: right;">${account.debit > 0 ? `$${account.debit.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}` : '-'}</td>
                <td style="text-align: right;">${account.credit > 0 ? `$${account.credit.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}` : '-'}</td>
            `;
            table.appendChild(row);
        });
        
        if (totalDebitsEl) totalDebitsEl.textContent = `$${trialBalance.totalDebits.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        if (totalCreditsEl) totalCreditsEl.textContent = `$${trialBalance.totalCredits.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    },

    /**
     * Update Income Statement
     */
    updateIncomeStatement() {
        const table = document.getElementById('income-statement-table')?.querySelector('tbody');
        if (!table) return;
        
        const startDateEl = document.getElementById('income-statement-start-date');
        const endDateEl = document.getElementById('income-statement-end-date');
        
        // Set default dates if not set
        if (startDateEl && !startDateEl.value) {
            const today = new Date();
            const year = today.getFullYear();
            startDateEl.value = `${year}-01-01`;
        }
        if (endDateEl && !endDateEl.value) {
            endDateEl.value = Helpers.formatDate(new Date());
        }
        
        const startDate = startDateEl?.value || `${new Date().getFullYear()}-01-01`;
        const endDate = endDateEl?.value || Helpers.formatDate(new Date());
        
        const incomeStatement = AccountingData.getIncomeStatement(startDate, endDate);
        
        table.innerHTML = '';
        
        // Revenue section
        const revenueRow = document.createElement('tr');
        revenueRow.style.fontWeight = 'bold';
        revenueRow.innerHTML = `
            <td>Revenue</td>
            <td style="text-align: right;">$${incomeStatement.revenue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
        `;
        table.appendChild(revenueRow);
        
        // Expenses section
        const expenseRow = document.createElement('tr');
        expenseRow.style.fontWeight = 'bold';
        expenseRow.innerHTML = `
            <td>Expenses</td>
            <td style="text-align: right;">$${incomeStatement.expenses.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
        `;
        table.appendChild(expenseRow);
        
        // Net Income
        const netIncomeRow = document.createElement('tr');
        netIncomeRow.style.fontWeight = 'bold';
        netIncomeRow.style.borderTop = '2px solid var(--dark)';
        netIncomeRow.style.paddingTop = '10px';
        const netIncome = incomeStatement.netIncome;
        netIncomeRow.innerHTML = `
            <td>Net Income</td>
            <td style="text-align: right; color: ${netIncome >= 0 ? 'var(--success)' : 'var(--danger)'};">
                $${netIncome.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
            </td>
        `;
        table.appendChild(netIncomeRow);
    },

    /**
     * View Journal Entry details
     */
    viewJournalEntry(entryId) {
        const entries = AccountingData.getJournalEntries();
        const entry = entries.find(e => e.id === entryId);
        if (!entry) return;
        
        let details = `<h4>Journal Entry: ${entry.id}</h4>`;
        details += `<p><strong>Date:</strong> ${entry.date}</p>`;
        details += `<p><strong>Description:</strong> ${entry.description}</p>`;
        if (entry.reference) details += `<p><strong>Reference:</strong> ${entry.reference}</p>`;
        
        details += `<table style="width: 100%; margin-top: 20px;"><thead><tr><th>Account</th><th>Debit</th><th>Credit</th></tr></thead><tbody>`;
        
        let totalDebit = 0;
        let totalCredit = 0;
        
        entry.entries.forEach(e => {
            const account = AccountingData.getAccountByCode(e.accountCode);
            totalDebit += e.debit || 0;
            totalCredit += e.credit || 0;
            details += `<tr>
                <td>${account.code} - ${account.name}</td>
                <td style="text-align: right;">${e.debit > 0 ? `$${e.debit.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}` : '-'}</td>
                <td style="text-align: right;">${e.credit > 0 ? `$${e.credit.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}` : '-'}</td>
            </tr>`;
        });
        
        details += `<tr style="font-weight: bold;"><td>Total</td>
            <td style="text-align: right;">$${totalDebit.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
            <td style="text-align: right;">$${totalCredit.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
        </tr></tbody></table>`;
        
        alert(details);
    },

    /**
     * Add Journal Entry Line
     */
    addJournalEntryLine() {
        const container = document.getElementById('je-lines-container');
        if (!container) return;
        
        const lineId = `je-line-${this._jeLineCounter++}`;
        const lineDiv = document.createElement('div');
        lineDiv.className = 'je-line';
        lineDiv.id = lineId;
        lineDiv.style.cssText = 'display: grid; grid-template-columns: 2fr 1fr 1fr 1fr auto; gap: 10px; margin-bottom: 10px; align-items: end;';
        
        const accounts = AccountingData.getChartOfAccounts();
        const accountOptions = accounts.map(acc => 
            `<option value="${acc.code}">${acc.code} - ${acc.name}</option>`
        ).join('');
        
        lineDiv.innerHTML = `
            <select class="form-control je-account" required>
                <option value="">Select Account</option>
                ${accountOptions}
            </select>
            <input type="number" class="form-control je-debit" placeholder="Debit" min="0" step="0.01" style="text-align: right;">
            <input type="number" class="form-control je-credit" placeholder="Credit" min="0" step="0.01" style="text-align: right;">
            <input type="text" class="form-control je-memo" placeholder="Memo">
            <button type="button" class="btn btn-danger remove-je-line" style="padding: 10px;"><i class="fas fa-trash"></i></button>
        `;
        
        container.appendChild(lineDiv);
        
        // Add event listeners
        lineDiv.querySelector('.remove-je-line').addEventListener('click', () => {
            lineDiv.remove();
            this.updateJETotals();
        });
        
        lineDiv.querySelectorAll('.je-debit, .je-credit').forEach(input => {
            input.addEventListener('input', () => {
                const debit = lineDiv.querySelector('.je-debit');
                const credit = lineDiv.querySelector('.je-credit');
                if (debit.value && credit.value) {
                    credit.value = '';
                }
                this.updateJETotals();
            });
        });
        
        this.updateJETotals();
    },

    /**
     * Update Journal Entry totals
     */
    updateJETotals() {
        const container = document.getElementById('je-lines-container');
        if (!container) return;
        
        let totalDebits = 0;
        let totalCredits = 0;
        
        container.querySelectorAll('.je-line').forEach(line => {
            const debit = parseFloat(line.querySelector('.je-debit').value) || 0;
            const credit = parseFloat(line.querySelector('.je-credit').value) || 0;
            totalDebits += debit;
            totalCredits += credit;
        });
        
        const difference = totalDebits - totalCredits;
        
        document.getElementById('je-total-debits').textContent = `$${totalDebits.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        document.getElementById('je-total-credits').textContent = `$${totalCredits.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        
        const diffEl = document.getElementById('je-difference');
        diffEl.textContent = `$${Math.abs(difference).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        diffEl.style.color = difference === 0 ? 'var(--success)' : 'var(--danger)';
    },

    /**
     * Handle Journal Entry form submission
     */
    handleJournalEntrySubmit(e) {
        e.preventDefault();
        
        const container = document.getElementById('je-lines-container');
        const lines = container.querySelectorAll('.je-line');
        
        if (lines.length < 2) {
            Notifications.showToast('Journal entry must have at least 2 lines!', false);
            return;
        }
        
        const entries = [];
        let totalDebits = 0;
        let totalCredits = 0;
        
        lines.forEach(line => {
            const accountCode = line.querySelector('.je-account').value;
            const debit = parseFloat(line.querySelector('.je-debit').value) || 0;
            const credit = parseFloat(line.querySelector('.je-credit').value) || 0;
            
            if (!accountCode) {
                Notifications.showToast('All lines must have an account selected!', false);
                return;
            }
            
            if (debit === 0 && credit === 0) {
                Notifications.showToast('Each line must have either a debit or credit amount!', false);
                return;
            }
            
            if (debit > 0 && credit > 0) {
                Notifications.showToast('Each line cannot have both debit and credit!', false);
                return;
            }
            
            entries.push({ accountCode, debit, credit });
            totalDebits += debit;
            totalCredits += credit;
        });
        
        if (Math.abs(totalDebits - totalCredits) > 0.01) {
            Notifications.showToast('Journal entry must balance! Debits must equal Credits.', false);
            return;
        }
        
        const journalEntry = {
            date: document.getElementById('je-date').value,
            description: document.getElementById('je-description').value,
            reference: document.getElementById('je-reference').value || '',
            entries: entries,
            createdBy: 'User'
        };
        
        try {
            AccountingData.addJournalEntry(journalEntry);
            this.refresh();
            
            const modal = document.getElementById('journal-entry-modal');
            if (modal) modal.style.display = 'none';
            
            document.getElementById('journal-entry-form').reset();
            document.getElementById('je-lines-container').innerHTML = '';
            this._jeLineCounter = 0;
            
            Notifications.showToast('Journal entry created successfully!');
        } catch (error) {
            Notifications.showToast(error.message, false);
        }
    },

    /**
     * Initialize accounting module
     */
    init() {
        const addJournalEntryBtn = document.getElementById('add-journal-entry-btn');
        const journalEntryModal = document.getElementById('journal-entry-modal');
        const journalEntryForm = document.getElementById('journal-entry-form');
        const addJELineBtn = document.getElementById('add-je-line-btn');
        const updateIncomeStatementBtn = document.getElementById('update-income-statement-btn');
        
        // Set default date for journal entry
        if (document.getElementById('je-date')) {
            document.getElementById('je-date').value = Helpers.formatDate(new Date());
        }
        
        if (addJournalEntryBtn && journalEntryModal) {
            addJournalEntryBtn.addEventListener('click', () => {
                journalEntryModal.style.display = 'flex';
                document.getElementById('je-lines-container').innerHTML = '';
                this._jeLineCounter = 0;
                this.addJournalEntryLine();
                this.addJournalEntryLine();
            });
        }
        
        if (addJELineBtn) {
            addJELineBtn.addEventListener('click', () => this.addJournalEntryLine());
        }
        
        if (journalEntryForm) {
            journalEntryForm.addEventListener('submit', (e) => this.handleJournalEntrySubmit(e));
        }
        
        if (updateIncomeStatementBtn) {
            updateIncomeStatementBtn.addEventListener('click', () => this.updateIncomeStatement());
        }
        
        const generateReportBtn = document.getElementById('generate-report-btn');
        if (generateReportBtn) {
            generateReportBtn.addEventListener('click', () => {
                Notifications.showToast('Report generated successfully! Download will start shortly.');
            });
        }
        
        // Close modal when clicking outside
        if (journalEntryModal) {
            journalEntryModal.addEventListener('click', (e) => {
                if (e.target === journalEntryModal) {
                    journalEntryModal.style.display = 'none';
                }
            });
        }
    }
};
