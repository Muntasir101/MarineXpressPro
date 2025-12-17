# System Requirements Specification (SRS)
## MarineMaster Pro - Shipping & Vessel Operations Management System

**Version:** 1.0  
**Date:** December 2024  
**Document Type:** Software Requirements Specification  
**Status:** Final

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Overall Description](#2-overall-description)
3. [System Features and Functional Requirements](#3-system-features-and-functional-requirements)
4. [Data Requirements](#4-data-requirements)
5. [Non-Functional Requirements](#5-non-functional-requirements)
6. [Appendices](#6-appendices)

---

## 1. Introduction

### 1.1 Purpose

This System Requirements Specification (SRS) document provides a comprehensive description of the MarineMaster Pro application. It serves as a reference for stakeholders, developers, testers, and project managers to understand the system's functionality, constraints, and requirements.

The document outlines the functional and non-functional requirements for a web-based shipping management system designed to manage vessel fleets, cargo operations, maintenance scheduling, and financial accounting.

### 1.2 Scope

**MarineMaster Pro** is a comprehensive browser-based management system that provides:

- **Fleet Management**: Complete vessel registry and management system
- **Cargo Operations**: End-to-end cargo booking, allocation, and tracking
- **Maintenance Management**: Vessel maintenance scheduling and tracking
- **Accounting System**: Full double-entry bookkeeping with Chart of Accounts, Journal Entries, Trial Balance, and Income Statement
- **Dashboard**: Real-time operational overview and quick access to key metrics

The system is designed as a single-page web application that operates entirely in the browser using client-side storage (localStorage) for data persistence. This version is intended for single-user or small team use without backend infrastructure.

### 1.3 Definitions, Acronyms, and Abbreviations

| Term | Definition |
|------|------------|
| **Vessel** | A ship or boat owned or operated by the company |
| **Cargo** | Goods or materials transported by vessel (Container, Bulk, Liquid, Reefer) |
| **Maintenance Task** | Scheduled or ongoing maintenance work on a vessel |
| **Chart of Accounts (CoA)** | Structured list of all accounts used in the accounting system |
| **Journal Entry (JE)** | Accounting record that documents a business transaction using double-entry bookkeeping |
| **Trial Balance (TB)** | Statement of all accounts showing debit and credit balances |
| **Income Statement (IS)** | Financial statement showing revenue, expenses, and net income for a period |
| **TEU** | Twenty-foot Equivalent Unit (container capacity measurement) |
| **localStorage** | Browser-based storage mechanism for persisting data locally |

### 1.4 References

- Double-entry bookkeeping principles (standard accounting practices)
- Font Awesome Icons Library v6.4.0
- Modern web standards (HTML5, CSS3, ES6+ JavaScript)

### 1.5 Overview

This document is organized into the following sections:

- **Section 2**: Overall description of the product, user classes, operating environment, and constraints
- **Section 3**: Detailed functional requirements for each system module
- **Section 4**: Data requirements and persistence mechanisms
- **Section 5**: Non-functional requirements including performance, usability, and security
- **Section 6**: Appendices with additional information

---

## 2. Overall Description

### 2.1 Product Perspective

MarineMaster Pro is a standalone web application that operates as a single-page application (SPA) with the following architecture:

- **Frontend**: Pure HTML5, CSS3, and JavaScript (ES6+)
- **Storage**: Browser localStorage for data persistence
- **No Backend**: All processing occurs client-side
- **No Database**: Data stored in browser's local storage
- **Modular Architecture**: Code organized into separate modules for maintainability

**System Context:**
- Input: User interactions through web interface
- Output: Data displays, reports, and notifications
- Storage: Browser localStorage
- External Dependencies: Font Awesome CDN for icons

### 2.2 User Classes and Characteristics

The system serves the following user classes:

#### 2.2.1 Operations Manager / Admin
- **Primary Role**: Manage day-to-day operations
- **Responsibilities**: 
  - Register and manage vessels
  - Book and allocate cargo
  - Schedule maintenance
  - Monitor operational status
- **Technical Skill**: Basic computer literacy
- **Frequency**: Daily use

#### 2.2.2 Accounting / Finance Personnel
- **Primary Role**: Financial management and reporting
- **Responsibilities**:
  - Record journal entries
  - Generate financial reports
  - Monitor financial performance
- **Technical Skill**: Accounting knowledge required
- **Frequency**: Daily to weekly use

#### 2.2.3 Management / Executives
- **Primary Role**: Strategic oversight
- **Responsibilities**:
  - Review dashboard metrics
  - Analyze profitability
  - Make strategic decisions
- **Technical Skill**: Basic computer literacy
- **Frequency**: Weekly to monthly use

**Note**: Current version does not implement user authentication or role-based access control. All users have access to all features.

### 2.3 Operating Environment

#### 2.3.1 Hardware Requirements
- **Minimum**: Desktop or laptop computer
- **Display**: Minimum 1024x768 resolution (recommended 1920x1080 or higher)
- **Input**: Keyboard and mouse/trackpad
- **Storage**: Browser with localStorage support

#### 2.3.2 Software Requirements
- **Operating System**: Windows 10+, macOS 10.14+, or Linux
- **Browser**: 
  - Google Chrome (latest version)
  - Microsoft Edge (latest version)
  - Mozilla Firefox (latest version)
  - Safari (latest version)
- **JavaScript**: ES6+ support required
- **Storage**: localStorage API support required

#### 2.3.3 Network Requirements
- **Initial Load**: Internet connection required for Font Awesome CDN
- **Operation**: Can function offline after initial load (except icon loading)

### 2.4 Design and Implementation Constraints

#### 2.4.1 Technical Constraints
- **No Backend Server**: All functionality must be client-side
- **No Database**: Must use browser localStorage for persistence
- **No External Frameworks**: Pure JavaScript implementation (no React, Vue, Angular)
- **Browser Compatibility**: Must support modern browsers with ES6+ features
- **Single Language**: English only (no internationalization)

#### 2.4.2 Business Constraints
- **Single User**: Designed for single-user or small team use
- **Data Volume**: Optimized for hundreds, not millions, of records
- **No Real-time Sync**: Data is local to browser/device
- **No Cloud Backup**: Data stored locally only

#### 2.4.3 Regulatory Constraints
- **Accounting Standards**: Follows basic double-entry bookkeeping principles
- **Data Privacy**: All data stored locally (no transmission to external servers)

### 2.5 Assumptions and Dependencies

#### 2.5.1 Assumptions
- Users have basic computer literacy
- Users understand basic shipping/transportation terminology
- Accounting users understand double-entry bookkeeping
- Browser localStorage is available and not disabled
- Users will not clear browser data (which would delete all stored information)
- Data volumes remain moderate (hundreds of records per entity type)

#### 2.5.2 Dependencies
- **Font Awesome CDN**: Required for icon display (can degrade gracefully if unavailable)
- **Browser localStorage API**: Critical dependency for data persistence
- **Modern JavaScript Support**: ES6+ features required

---

## 3. System Features and Functional Requirements

### 3.1 Dashboard Module

#### 3.1.1 Overview
The Dashboard provides a high-level overview of key operational metrics and recent activities. It serves as the landing page and primary navigation point.

#### 3.1.2 Functional Requirements

**F-DASH-1: Display Summary Statistics**
- **Priority**: High
- **Description**: The dashboard must display four key statistics:
  - Total number of vessels in the system
  - Total number of cargo shipments
  - Number of vessels currently in port (location contains "Port")
  - Number of active maintenance tasks (status = "Scheduled" or "In Progress")
- **Input**: Data from DataManager (vessels, cargos, maintenanceTasks)
- **Output**: Four stat cards with icons and numbers
- **Update Frequency**: Real-time (refreshes when data changes)

**F-DASH-2: Recent Cargo Operations Table**
- **Priority**: High
- **Description**: Display a table showing the 5 most recent cargo operations
- **Columns**: 
  - Cargo ID
  - Vessel Name (or "Not Assigned" if no vessel)
  - Origin
  - Destination
  - Status (with color-coded badge)
  - Actions (View, Edit buttons)
- **Sorting**: Most recent first (based on array order)
- **Update Frequency**: Real-time

**F-DASH-3: View Cargo Action**
- **Priority**: Medium
- **Description**: When user clicks "View" button on a cargo in the recent operations table:
  1. Navigate to Cargo Operations section
  2. Open the cargo view modal (view-cargo-modal)
  3. Display all cargo details in read-only format
- **Input**: Cargo ID from clicked button
- **Output**: Modal with cargo details

**F-DASH-4: Edit Cargo Action**
- **Priority**: Medium
- **Description**: When user clicks "Edit" button on a cargo in the recent operations table:
  1. Navigate to Cargo Operations section
  2. Open the cargo edit modal (edit-cargo-modal)
  3. Pre-fill form with existing cargo data
  4. Allow user to modify and save
- **Input**: Cargo ID from clicked button
- **Output**: Modal with editable cargo form

**F-DASH-5: View All Cargo Button**
- **Priority**: Low
- **Description**: "View All" button navigates to the Cargo Operations section
- **Action**: Section navigation only (no data modification)

#### 3.1.3 User Interface Requirements
- Dashboard cards must be responsive (stack on mobile, grid on desktop)
- Status badges must use color coding (green for active, yellow for pending, red for inactive)
- Icons must be clearly visible and accessible
- Table must be scrollable on smaller screens

---

### 3.2 Fleet Management Module

#### 3.2.1 Overview
The Fleet Management module provides complete vessel registry and management capabilities, including registration, viewing, editing, deletion, and search/filter functionality.

#### 3.2.2 Data Model

**Vessel Entity:**
- **id** (String, Required): Unique identifier (format: VS-XXXX)
- **name** (String, Required): Vessel name
- **type** (String, Required): Vessel type (Container Ship, Bulk Carrier, Tanker, Ro-Ro Vessel)
- **year** (Number, Required): Year built (1950-2023)
- **capacity** (Number, Required): Capacity in TEU
- **flag** (String, Required): Flag country
- **location** (String, Required): Current location
- **status** (String, Required): Active, Inactive, or Maintenance

#### 3.2.3 Functional Requirements

**F-FLEET-1: Register New Vessel**
- **Priority**: High
- **Description**: User can register a new vessel in the system
- **Process**:
  1. Click "Add New Vessel" button
  2. Modal opens with vessel registration form
  3. Fill required fields (name, type, year, capacity, flag, location, status)
  4. Submit form
  5. System generates unique vessel ID (VS-XXXX)
  6. Vessel added to system
  7. Data saved to localStorage
  8. Fleet table and dashboard refresh
- **Validation**:
  - All fields required
  - Year must be between 1950 and 2023
  - Capacity must be positive number
- **Output**: Success notification, updated vessel list

**F-FLEET-2: Display Vessel List**
- **Priority**: High
- **Description**: Display all vessels in a table format
- **Columns**: Name, Type, Year, Capacity (formatted with commas), Location, Status (with badge), Actions
- **Sorting**: Default order (as stored in array)
- **Update**: Real-time when data changes

**F-FLEET-3: Search and Filter Vessels**
- **Priority**: Medium
- **Description**: Users can search and filter vessels
- **Search**: By vessel name (case-insensitive partial match)
- **Filters**: 
  - By vessel type (dropdown: All Types, Container Ship, Bulk Carrier, Tanker)
  - By status (dropdown: All Statuses, Active, Inactive, Maintenance)
- **Logic**: Filters are combined with AND logic
- **Update**: Table updates immediately when filters change

**F-FLEET-4: View Vessel Details**
- **Priority**: Medium
- **Description**: Display complete vessel information in read-only modal
- **Process**:
  1. Click "View" button (eye icon) on vessel row
  2. Modal opens showing all vessel fields
  3. Information displayed in formatted grid layout
- **Fields Displayed**: ID, Name, Type, Year, Capacity, Flag, Location, Status
- **Output**: Read-only modal with vessel details

**F-FLEET-5: Edit Vessel**
- **Priority**: High
- **Description**: Modify existing vessel information
- **Process**:
  1. Click "Edit" button on vessel row
  2. Modal opens in edit mode with form pre-filled
  3. User modifies fields
  4. Submit form
  5. Vessel updated in system
  6. Data saved to localStorage
  7. Fleet table and dashboard refresh
- **Validation**: Same as F-FLEET-1
- **Output**: Success notification, updated vessel list

**F-FLEET-6: Delete Vessel**
- **Priority**: Medium
- **Description**: Remove vessel from system
- **Process**:
  1. Click "Delete" button on vessel row
  2. Confirmation dialog appears
  3. If confirmed, vessel removed from list
  4. Data saved to localStorage
  5. Fleet table and dashboard refresh
- **Validation**: Confirmation required before deletion
- **Output**: Success notification, updated vessel list

**F-FLEET-7: Vessel Status Management**
- **Priority**: High
- **Description**: Vessel status must be synchronized with maintenance operations
- **Rules**:
  - When maintenance is scheduled for a vessel, status changes to "Maintenance"
  - When maintenance is completed, status returns to "Active" (if no other pending maintenance)
  - Status can be manually changed via edit function
- **Integration**: Works with Maintenance module

---

### 3.3 Cargo Operations Module

#### 3.3.1 Overview
The Cargo Operations module manages the complete cargo lifecycle from booking through delivery, with sub-modules for booking, allocation, load/unload operations, and cargo management.

#### 3.3.2 Data Model

**Cargo Entity:**
- **id** (String, Required): Unique identifier (format: CG-XXXX)
- **type** (String, Required): Container, Bulk, Liquid, or Reefer
- **weight** (Number, Required): Weight in tons
- **origin** (String, Required): Origin location
- **destination** (String, Required): Destination location
- **status** (String, Required): Booked, Loading, In Transit, Unloading, Delivered
- **vessel** (String, Optional): Assigned vessel ID (null if not allocated)
- **loadingDate** (String, Optional): Date when loading occurred
- **estimatedArrival** (String, Optional): Estimated arrival date
- **unloadingDate** (String, Optional): Date when unloading occurred

#### 3.3.3 Booking Sub-Module

**F-CARGO-1: Create Cargo Booking**
- **Priority**: High
- **Description**: Create a new cargo booking
- **Process**:
  1. Navigate to "Booking" tab in Cargo Operations
  2. Fill form: Cargo Type, Weight (tons), Origin, Destination
  3. Click "Book Cargo" button
  4. System generates unique cargo ID (CG-XXXX)
  5. Status set to "Booked"
  6. Vessel field set to null
  7. Cargo added to system
  8. Data saved to localStorage
  9. Form reset
  10. Dashboard and cargo list refresh
- **Validation**:
  - All fields required
  - Weight must be positive number
- **Output**: Success notification, new cargo in system

#### 3.3.4 Allocation Sub-Module

**F-CARGO-2: Allocate Cargo to Vessel**
- **Priority**: High
- **Description**: Assign a booked cargo to a vessel
- **Process**:
  1. Navigate to "Allocation" tab
  2. Select cargo from dropdown (shows only unallocated cargos)
  3. Select vessel from dropdown (shows only active vessels)
  4. Enter Loading Date and Estimated Arrival Date
  5. Click "Allocate Cargo" button
  6. Cargo updated: vessel assigned, status changed to "Loading", dates saved
  7. Data saved to localStorage
  8. Cargo list and dropdowns refresh
- **Validation**:
  - Cargo and vessel must be selected
  - Dates must be valid
  - Only unallocated cargos shown in dropdown
  - Only active vessels shown in dropdown
- **Output**: Success notification with vessel name

#### 3.3.5 Load/Unload Sub-Module

**F-CARGO-3: Record Load/Unload Operations**
- **Priority**: High
- **Description**: Record loading and unloading operations
- **Process**:
  1. Navigate to "Load/Unload" tab
  2. Select Operation Type (Loading or Unloading)
  3. Select cargo from dropdown
  4. Enter Operation Date
  5. Select Operation Status (Scheduled, In Progress, Completed)
  6. Click "Save Operation" button
  7. System updates cargo:
     - If Loading + Completed: status → "In Transit", loadingDate saved
     - If Unloading + Completed: status → "Delivered", unloadingDate saved
  8. Data saved to localStorage
  9. Cargo list refreshes
- **Status Transition Rules**:
  - Loading + Completed → Status: "In Transit"
  - Unloading + Completed → Status: "Delivered"
  - Other combinations preserve current status or update dates only
- **Output**: Success notification

#### 3.3.6 Cargo Management

**F-CARGO-4: Display Cargo List**
- **Priority**: High
- **Description**: Display all cargos in a comprehensive table
- **Columns**: Cargo ID, Type, Weight, Origin, Destination, Status (with badge), Vessel Name, Actions
- **Update**: Real-time when data changes
- **Location**: Below the tabs in Cargo Operations section

**F-CARGO-5: View Cargo Details**
- **Priority**: Medium
- **Description**: Display complete cargo information
- **Process**:
  1. Click "View" button on cargo row
  2. Modal opens showing all cargo details
  3. Displays: ID, Type, Weight, Status, Origin, Destination, Assigned Vessel, Loading Date, Estimated Arrival, Unloading Date (if available)
- **Output**: Read-only modal with formatted cargo details

**F-CARGO-6: Edit Cargo**
- **Priority**: High
- **Description**: Modify cargo information
- **Process**:
  1. Click "Edit" button on cargo row
  2. Modal opens with edit form pre-filled
  3. Editable fields: Type, Weight, Origin, Destination, Status
  4. Submit form
  5. Cargo updated in system
  6. Data saved to localStorage
  7. Cargo list and dashboard refresh
- **Validation**: All fields required, weight must be positive
- **Output**: Success notification, updated cargo list

**F-CARGO-7: Delete Cargo**
- **Priority**: Medium
- **Description**: Remove cargo from system
- **Process**:
  1. Click "Delete" button on cargo row
  2. Confirmation dialog appears
  3. If confirmed, cargo removed
  4. Data saved to localStorage
  5. Cargo list and dashboard refresh
- **Validation**: Confirmation required
- **Output**: Success notification, updated cargo list

**F-CARGO-8: New Booking Button**
- **Priority**: Medium
- **Description**: "New Booking" button in header navigates to Booking tab and resets form
- **Action**: Section navigation and form reset

---

### 3.4 Maintenance Management Module

#### 3.4.1 Overview
The Maintenance Management module handles vessel maintenance scheduling, tracking, and completion. It manages maintenance tasks across three states: Scheduled, In Progress, and Completed.

#### 3.4.2 Data Model

**Maintenance Task Entity:**
- **id** (String, Required): Unique identifier (format: MT-XXXX)
- **vesselId** (String, Required): Reference to vessel
- **vesselName** (String, Required): Vessel name (denormalized for display)
- **type** (String, Required): Maintenance type (Engine Maintenance, Hull Cleaning, Navigation System, Other)
- **scheduledDate** (String, Required): Originally scheduled date
- **startDate** (String, Optional): Date when maintenance started
- **estimatedCompletion** (String, Optional): Estimated completion date
- **completedDate** (String, Optional): Actual completion date
- **duration** (Number, Required): Estimated duration in days
- **cost** (Number, Required): Estimated or actual cost
- **status** (String, Required): Scheduled, In Progress, or Completed
- **description** (String, Optional): Additional details

#### 3.4.3 Functional Requirements

**F-MAINT-1: Schedule Maintenance**
- **Priority**: High
- **Description**: Create a new maintenance task
- **Process**:
  1. Click "Schedule Maintenance" button
  2. Modal opens with maintenance form
  3. Select vessel (dropdown excludes vessels already in Maintenance status)
  4. Select maintenance type
  5. Enter scheduled date, duration (days), estimated cost, description
  6. Submit form
  7. System generates unique maintenance ID (MT-XXXX)
  8. Status set to "Scheduled"
  9. Vessel status updated to "Maintenance"
  10. Task added to system
  11. Data saved to localStorage
  12. Maintenance tables, fleet, and dashboard refresh
- **Validation**:
  - All required fields must be filled
  - Duration must be positive integer
  - Cost must be positive number
  - Vessel must be selected
- **Output**: Success notification, new task in Upcoming tab

**F-MAINT-2: Maintenance Tabs**
- **Priority**: High
- **Description**: Organize maintenance tasks by status
- **Tabs**:
  - **Upcoming**: All tasks with status "Scheduled"
  - **In Progress**: All tasks with status "In Progress"
  - **History**: All tasks with status "Completed"
- **Table Columns by Tab**:
  - Upcoming: Vessel, Type, Scheduled Date, Duration, Status, Actions
  - In Progress: Vessel, Type, Start Date, Estimated Completion, Status, Actions
  - History: Vessel, Type, Completed Date, Duration, Cost, Actions
- **Update**: Real-time when data changes

**F-MAINT-3: View Maintenance Details**
- **Priority**: Medium
- **Description**: Display complete maintenance task information
- **Availability**: All statuses (Scheduled, In Progress, Completed)
- **Process**:
  1. Click "View" button on maintenance row
  2. Modal opens showing all task details
  3. Displays: ID, Vessel, Type, Status, Scheduled Date, Start Date (if available), Estimated Completion (if available), Completed Date (if available), Duration, Cost, Description
- **Output**: Read-only modal with formatted details

**F-MAINT-4: Start Maintenance**
- **Priority**: High
- **Description**: Begin a scheduled maintenance task
- **Availability**: Only for tasks with status "Scheduled"
- **Process**:
  1. Click "Start" button (play icon) on scheduled task
  2. Status changes to "In Progress"
  3. Start Date set to current date
  4. Estimated Completion calculated: startDate + duration
  5. Vessel status remains "Maintenance"
  6. Task moves from Upcoming to In Progress tab
  7. Data saved to localStorage
  8. Tables refresh
- **Output**: Success notification, task moved to In Progress tab

**F-MAINT-5: Complete Maintenance**
- **Priority**: High
- **Description**: Mark maintenance task as completed
- **Availability**: Only for tasks with status "In Progress"
- **Process**:
  1. Click "Complete" button (checkmark icon) on in-progress task
  2. Status changes to "Completed"
  3. Completed Date set to current date
  4. Vessel status updated to "Active" (if no other pending maintenance for that vessel)
  5. Task moves from In Progress to History tab
  6. Data saved to localStorage
  7. Fleet, maintenance tables, and dashboard refresh
- **Vessel Status Logic**: 
  - Check if vessel has other Scheduled or In Progress maintenance
  - If no other maintenance, set vessel status to "Active"
  - If other maintenance exists, keep vessel status as "Maintenance"
- **Output**: Success notification, task moved to History tab

**F-MAINT-6: Edit Maintenance**
- **Priority**: Medium
- **Description**: Modify maintenance task details
- **Availability**: Only for tasks with status "Scheduled" or "In Progress" (not Completed)
- **Process**:
  1. Click "Edit" button on maintenance row
  2. Modal opens in edit mode with form pre-filled
  3. User can modify: Vessel, Type, Scheduled Date, Duration, Cost, Description
  4. Submit form
  5. Task updated in system
  6. If vessel changed, update old and new vessel statuses appropriately
  7. Data saved to localStorage
  8. Maintenance tables and fleet refresh
- **Validation**: Same as F-MAINT-1
- **Restrictions**: Cannot edit Completed tasks
- **Output**: Success notification or error if attempting to edit completed task

**F-MAINT-7: Delete Maintenance**
- **Priority**: Low
- **Description**: Remove maintenance task from system
- **Availability**: Only for tasks with status "Scheduled"
- **Process**:
  1. Click "Delete" button on scheduled task
  2. Confirmation dialog appears
  3. If confirmed, task removed
  4. If this was the only maintenance for a vessel in Maintenance status, restore vessel to "Active"
  5. Data saved to localStorage
  6. Maintenance tables and fleet refresh
- **Validation**: Confirmation required, only Scheduled tasks can be deleted
- **Output**: Success notification, updated maintenance list

---

### 3.5 Accounting Module

#### 3.5.1 Overview
The Accounting Module implements a full double-entry bookkeeping system with Chart of Accounts, Journal Entries, Trial Balance, and Income Statement. This is a complete accounting system following standard accounting principles.

#### 3.5.2 Chart of Accounts

**F-ACC-1: Predefined Chart of Accounts**
- **Priority**: High
- **Description**: System includes a predefined Chart of Accounts with standard shipping industry accounts
- **Account Structure**:
  - **Assets (1000-1999)**:
    - 1000: Cash
    - 1100: Accounts Receivable
    - 1200: Vessels
    - 1300: Accumulated Depreciation - Vessels
  - **Liabilities (2000-2999)**:
    - 2000: Accounts Payable
    - 2100: Accrued Expenses
    - 2200: Long-term Debt
  - **Equity (3000-3999)**:
    - 3000: Capital
    - 3100: Retained Earnings
  - **Revenue (4000-4999)**:
    - 4000: Freight Revenue
    - 4100: Charter Revenue
    - 4200: Other Revenue
  - **Expenses (5000-5999)**:
    - 5000: Fuel Expense
    - 5100: Maintenance Expense
    - 5200: Port Fees
    - 5300: Crew Wages
    - 5400: Insurance Expense
    - 5500: Depreciation Expense
    - 5600: Other Operating Expenses
- **Account Properties**:
  - Code (unique identifier)
  - Name
  - Type (Asset, Liability, Equity, Revenue, Expense)
  - Category (sub-classification)
  - Normal Balance (Debit or Credit)
- **Storage**: Stored in localStorage, can be extended (future enhancement)

**F-ACC-2: Display Chart of Accounts**
- **Priority**: High
- **Description**: Display all accounts with current balances
- **Table Columns**: Account Code, Account Name, Type, Category, Normal Balance, Current Balance
- **Balance Calculation**: Real-time calculation from all journal entries
- **Balance Display**: 
  - Positive balances shown as positive numbers
  - Negative balances shown in parentheses
  - Formatted as currency ($X,XXX.XX)
- **Update**: Real-time when journal entries change

#### 3.5.3 Journal Entries

**F-ACC-3: Create Journal Entry**
- **Priority**: High
- **Description**: Record accounting transactions using double-entry bookkeeping
- **Process**:
  1. Click "New Journal Entry" button
  2. Modal opens with journal entry form
  3. Enter Date, Reference (optional), Description
  4. Add journal entry lines (minimum 2 lines):
     - Select Account from dropdown
     - Enter Debit amount OR Credit amount (not both)
     - Enter Memo (optional)
  5. System validates:
     - At least 2 lines required
     - Each line must have account selected
     - Each line must have either debit OR credit (not both, not neither)
     - Total Debits must equal Total Credits
  6. If valid, journal entry saved
  7. System generates unique entry ID (JE-XXXX)
  8. Entry sorted by date
  9. Data saved to localStorage
  10. All accounting views refresh
- **Validation Rules**:
  - Minimum 2 lines required
  - All accounts must be selected
  - Each line: (debit > 0 XOR credit > 0) AND NOT (debit > 0 AND credit > 0)
  - Sum of all debits = Sum of all credits (within 0.01 tolerance)
- **Error Handling**: Display error message if validation fails
- **Output**: Success notification, updated journal entries list

**F-ACC-4: Add Journal Entry Line**
- **Priority**: High
- **Description**: Add additional lines to journal entry
- **Process**:
  1. Click "Add Line" button
  2. New line added to form with:
     - Account dropdown (all accounts from Chart of Accounts)
     - Debit input field
     - Credit input field
     - Memo input field
     - Remove button
  3. Debit and Credit fields are mutually exclusive (entering one clears the other)
  4. Totals update automatically
- **UI Behavior**:
  - Lines displayed in scrollable container
  - Each line can be removed individually
  - Totals displayed at bottom (Debits, Credits, Difference)
  - Difference highlighted in green if zero, red if non-zero

**F-ACC-5: View Journal Entries**
- **Priority**: Medium
- **Description**: Display all journal entries in chronological order
- **Table Columns**: Date, Entry #, Description, Reference, Total Debit, Total Credit, Actions
- **Sorting**: Most recent first (reverse chronological)
- **Display**: Each entry shows aggregate debits and credits
- **Actions**: View button to see detailed line items

**F-ACC-6: View Journal Entry Details**
- **Priority**: Medium
- **Description**: Display complete journal entry with all line items
- **Process**:
  1. Click "View" button on journal entry
  2. Display shows:
     - Entry ID, Date, Description, Reference
     - Table of all line items: Account Code & Name, Debit, Credit
     - Totals: Total Debit, Total Credit
- **Output**: Detailed view (currently alert, can be enhanced to modal)

#### 3.5.4 Trial Balance

**F-ACC-7: Generate Trial Balance**
- **Priority**: High
- **Description**: Generate trial balance showing all accounts with debit and credit balances
- **Process**:
  1. Navigate to "Trial Balance" tab
  2. System calculates balances for all accounts from journal entries
  3. Displays table with:
     - Account Code
     - Account Name
     - Account Type
     - Debit Balance (if account has debit balance)
     - Credit Balance (if account has credit balance)
  4. Totals displayed at bottom:
     - Total Debits
     - Total Credits
- **Balance Calculation**:
  - For Debit Normal Balance accounts: balance = sum(debits) - sum(credits)
  - For Credit Normal Balance accounts: balance = sum(credits) - sum(debits)
  - Display: Show positive balances in appropriate column, zero or negative in opposite column
- **Validation**: In balanced system, Total Debits = Total Credits
- **Update**: Real-time when journal entries change

#### 3.5.5 Income Statement

**F-ACC-8: Generate Income Statement**
- **Priority**: High
- **Description**: Generate income statement for a specified date range
- **Process**:
  1. Navigate to "Income Statement" tab
  2. Enter "From Date" and "To Date" (defaults to current year start and today)
  3. Click "Update" button
  4. System calculates:
     - **Total Revenue**: Sum of all revenue account transactions in period
       - Revenue = sum(credits to revenue accounts) - sum(debits to revenue accounts)
     - **Total Expenses**: Sum of all expense account transactions in period
       - Expenses = sum(debits to expense accounts) - sum(credits to expense accounts)
     - **Net Income**: Revenue - Expenses
  5. Display results in table:
     - Revenue: $X,XXX.XX
     - Expenses: $X,XXX.XX
     - Net Income: $X,XXX.XX (green if positive, red if negative)
- **Date Range**: User can select any date range
- **Calculation Method**: Only includes journal entries with dates within the specified range
- **Update**: Recalculates when date range changes or new entries added

#### 3.5.6 Summary Cards

**F-ACC-9: Financial Summary Cards**
- **Priority**: High
- **Description**: Display key financial metrics at top of accounting section
- **Cards**:
  - **Total Revenue**: Year-to-date revenue (January 1 to today)
  - **Total Expenses**: Year-to-date expenses (January 1 to today)
  - **Net Income**: Year-to-date net income (Revenue - Expenses)
- **Calculation**: Uses Income Statement logic for current year
- **Display**: Large numbers with currency formatting, color-coded (green for revenue/profit, red for expenses)
- **Update**: Real-time when journal entries change
- **Period Display**: Shows "YYYY YTD" below each amount

#### 3.5.7 Accounting Data Integrity

**F-ACC-10: Double-Entry Validation**
- **Priority**: Critical
- **Description**: Ensure all journal entries follow double-entry bookkeeping rules
- **Rules**:
  - Every journal entry must have at least 2 lines
  - Total debits must equal total credits
  - Each line must affect exactly one account
  - Each line must have either debit OR credit (not both, not neither)
- **Enforcement**: Validation occurs before saving journal entry
- **Error Message**: Clear error message if validation fails

**F-ACC-11: Account Balance Calculation**
- **Priority**: Critical
- **Description**: Calculate account balances from journal entries
- **Method**:
  - For each account, sum all debits and credits from all journal entries
  - Apply normal balance rules:
    - Debit Normal Balance: balance = debits - credits
    - Credit Normal Balance: balance = credits - debits
- **Update Frequency**: Real-time (recalculated when entries change)
- **Accuracy**: Must be accurate to 2 decimal places

---

## 4. Data Requirements

### 4.1 Data Storage

#### 4.1.1 Storage Mechanism
- **Technology**: Browser localStorage API
- **Format**: JSON strings
- **Keys**:
  - `vessels`: Array of vessel objects
  - `cargos`: Array of cargo objects
  - `maintenanceTasks`: Array of maintenance task objects
  - `chartOfAccounts`: Array of account objects
  - `journalEntries`: Array of journal entry objects

#### 4.1.2 Data Persistence
- **Automatic Save**: Data saved immediately after any create, update, or delete operation
- **Load on Init**: Data loaded from localStorage when application starts
- **Default Data**: System includes sample data if localStorage is empty

#### 4.1.3 Data Limitations
- **Browser Storage Limit**: Typically 5-10MB per domain
- **Record Limits**: Optimized for hundreds of records per entity type
- **No Backup**: Data exists only in browser (no cloud backup)
- **No Sync**: Data does not sync across devices or browsers

### 4.2 Data Models

#### 4.2.1 Vessel Data Model
```javascript
{
  id: "VS-XXXX",           // String, unique
  name: "Vessel Name",     // String, required
  type: "Container Ship",  // String, enum
  year: 2018,              // Number, 1950-2023
  capacity: 15000,         // Number, TEU
  flag: "Panama",          // String
  location: "Pacific Ocean", // String
  status: "Active"         // String, enum: Active/Inactive/Maintenance
}
```

#### 4.2.2 Cargo Data Model
```javascript
{
  id: "CG-XXXX",                    // String, unique
  type: "Container",                // String, enum
  weight: 120,                      // Number, tons
  origin: "Shanghai",               // String
  destination: "Los Angeles",       // String
  status: "In Transit",             // String, enum
  vessel: "VS-001",                 // String or null
  loadingDate: "2024-01-15",       // String, ISO date or null
  estimatedArrival: "2024-02-20",  // String, ISO date or null
  unloadingDate: "2024-02-25"      // String, ISO date or null
}
```

#### 4.2.3 Maintenance Task Data Model
```javascript
{
  id: "MT-XXXX",                    // String, unique
  vesselId: "VS-001",               // String, required
  vesselName: "Atlantic Star",      // String, required
  type: "Engine Maintenance",       // String, enum
  scheduledDate: "2024-03-01",      // String, ISO date
  startDate: "2024-03-01",          // String, ISO date or null
  estimatedCompletion: "2024-03-15", // String, ISO date or null
  completedDate: "2024-03-14",      // String, ISO date or null
  duration: 14,                     // Number, days
  cost: 125000,                     // Number, currency
  status: "Scheduled",              // String, enum
  description: "Routine overhaul"   // String, optional
}
```

#### 4.2.4 Chart of Accounts Data Model
```javascript
{
  code: "1000",                     // String, unique
  name: "Cash",                     // String
  type: "Asset",                    // String, enum
  category: "Current Asset",        // String
  normalBalance: "Debit"            // String, enum: Debit/Credit
}
```

#### 4.2.5 Journal Entry Data Model
```javascript
{
  id: "JE-XXXX",                    // String, unique
  date: "2024-01-15",               // String, ISO date
  description: "Freight revenue",   // String
  reference: "INV-001",             // String, optional
  entries: [                        // Array of entry lines
    {
      accountCode: "4000",          // String
      debit: 0,                     // Number
      credit: 50000                  // Number
    },
    {
      accountCode: "1100",
      debit: 50000,
      credit: 0
    }
  ],
  createdBy: "User"                 // String
}
```

### 4.3 Data Integrity Rules

#### 4.3.1 Uniqueness Constraints
- Vessel IDs must be unique
- Cargo IDs must be unique
- Maintenance Task IDs must be unique
- Journal Entry IDs must be unique
- Account Codes must be unique

#### 4.3.2 Referential Integrity
- Cargo.vessel must reference existing Vessel.id or be null
- MaintenanceTask.vesselId must reference existing Vessel.id
- JournalEntry.entries[].accountCode must reference existing Account.code

#### 4.3.3 Business Rules
- Vessel status must be consistent with maintenance state
- Cargo status transitions must follow defined workflow
- Journal entries must balance (debits = credits)
- Account balances calculated from journal entries only

### 4.4 Data Validation

#### 4.4.1 Input Validation
- Required fields must not be empty
- Numeric fields must be valid numbers
- Date fields must be valid ISO date format
- Enumerated fields must match allowed values
- Amounts must be non-negative

#### 4.4.2 Business Validation
- Vessel year must be between 1950 and current year
- Cargo weight must be positive
- Maintenance duration must be positive integer
- Journal entry must have balanced debits and credits
- Maintenance can only be edited if status is Scheduled or In Progress

---

## 5. Non-Functional Requirements

### 5.1 Performance Requirements

#### 5.1.1 Response Time
- **Page Load**: Initial page load should complete within 2 seconds
- **Data Refresh**: Table refreshes should complete within 1 second for up to 200 records
- **Modal Open**: Modals should open instantly (< 100ms)
- **Search/Filter**: Filter operations should complete within 500ms
- **Balance Calculation**: Account balance calculations should complete within 1 second for up to 2000 journal entries

#### 5.1.2 Throughput
- System should handle:
  - Up to 200 vessels
  - Up to 500 cargo records
  - Up to 500 maintenance tasks
  - Up to 2000 journal entries
- All operations should remain responsive within these limits

#### 5.1.3 Resource Utilization
- **Memory**: Should not exceed 100MB browser memory usage
- **Storage**: Should not exceed 5MB localStorage usage
- **CPU**: Should not cause browser freezing during normal operations

### 5.2 Usability Requirements

#### 5.2.1 User Interface
- **Layout**: Clean, modern, professional appearance
- **Navigation**: Intuitive sidebar navigation with clear section names
- **Icons**: Font Awesome icons for visual clarity
- **Colors**: Consistent color scheme with status indicators
- **Typography**: Readable fonts with appropriate sizing

#### 5.2.2 User Experience
- **Responsive Design**: 
  - Desktop (≥1024px): Full sidebar and multi-column layouts
  - Tablet (768-1023px): Collapsed sidebar, adapted layouts
  - Mobile (<768px): Bottom navigation bar, single-column layouts
- **Feedback**: 
  - Toast notifications for all user actions
  - Success messages (green) and error messages (red)
  - Confirmation dialogs for destructive actions
- **Accessibility**:
  - Keyboard navigation support
  - Clear button labels and tooltips
  - Color coding with text labels (not color-only)

#### 5.2.3 Learning Curve
- New users should be able to perform basic operations within 15 minutes
- System should be self-explanatory with minimal training required
- Help text and tooltips available where needed

### 5.3 Reliability Requirements

#### 5.3.1 Availability
- System available whenever browser is open and page is loaded
- No server dependencies (except initial CDN load for icons)
- Can function offline after initial page load

#### 5.3.2 Data Persistence
- Data persists across browser sessions
- Data survives browser restarts
- Data lost only if:
  - User clears browser data
  - Browser storage quota exceeded
  - Browser in private/incognito mode (session-only storage)

#### 5.3.3 Error Handling
- Graceful handling of missing data
- Validation errors displayed clearly to user
- System should not crash on invalid input
- Error messages should be user-friendly

### 5.4 Security Requirements

#### 5.4.1 Data Security
- **Current Version**: No authentication or authorization
- **Data Storage**: All data stored locally in browser
- **No Transmission**: No data sent to external servers
- **Limitation**: Not suitable for production use with sensitive data without additional security measures

#### 5.4.2 Input Validation
- All user inputs validated before processing
- SQL injection not applicable (no database)
- XSS protection through proper input sanitization
- No external API calls that could expose data

#### 5.4.3 Future Security Considerations
- User authentication and authorization (future enhancement)
- Role-based access control (future enhancement)
- Data encryption for sensitive information (future enhancement)
- Secure backend API with authentication (future enhancement)

### 5.5 Maintainability Requirements

#### 5.5.1 Code Organization
- **Modular Structure**: Separate modules for each feature
- **File Organization**:
  - `js/modules/`: Feature modules (dashboard, fleet, cargo, maintenance, accounting)
  - `js/data/`: Data management modules
  - `js/utils/`: Utility functions
  - `css/`: Stylesheets
- **Naming Conventions**: Clear, descriptive names
- **Comments**: Code documented with JSDoc-style comments

#### 5.5.2 Extensibility
- Easy to add new vessel types
- Easy to add new cargo types
- Easy to add new maintenance types
- Easy to extend Chart of Accounts
- Modular design allows feature additions without major refactoring

#### 5.5.3 Documentation
- Code comments explain complex logic
- Module structure documented
- README.md with setup instructions
- MODULES.md with feature overview

### 5.6 Portability Requirements

#### 5.6.1 Browser Compatibility
- Works on Chrome, Edge, Firefox, Safari (latest versions)
- Graceful degradation for older browsers
- No browser-specific code

#### 5.6.2 Platform Independence
- Works on Windows, macOS, Linux
- No platform-specific dependencies
- Standard web technologies only

#### 5.6.3 Deployment
- Can be deployed to any static web hosting
- No server-side requirements
- Can run from local file system (file:// protocol)

### 5.7 Scalability Requirements

#### 5.7.1 Data Volume
- Designed for small to medium shipping companies
- Optimized for hundreds of records per entity
- Performance may degrade with thousands of records

#### 5.7.2 User Volume
- Single-user or small team use
- No concurrent user management
- No multi-user synchronization

### 5.8 Interface Requirements

#### 5.8.1 User Interfaces
- **Primary Interface**: Web browser
- **Input Methods**: Mouse, keyboard, touch (on tablets)
- **Output Methods**: Screen display, toast notifications

#### 5.8.2 Hardware Interfaces
- Standard computer display
- Standard keyboard and pointing device
- No specialized hardware required

#### 5.8.3 Software Interfaces
- **Font Awesome CDN**: For icon display
- **Browser APIs**: localStorage, DOM, ES6+ JavaScript

#### 5.8.4 Communication Interfaces
- **Initial Load**: HTTP/HTTPS for Font Awesome CDN
- **No Ongoing Communication**: System operates offline after initial load

---

## 6. Appendices

### 6.1 Glossary

| Term | Definition |
|------|------------|
| **Asset** | Resource owned by the company with economic value |
| **Balance Sheet** | Financial statement showing assets, liabilities, and equity |
| **Bulk Carrier** | Vessel designed to carry bulk cargo (grain, coal, ore) |
| **Container Ship** | Vessel designed to carry standardized shipping containers |
| **Credit** | Accounting entry that increases liabilities/equity/revenue or decreases assets/expenses |
| **Debit** | Accounting entry that increases assets/expenses or decreases liabilities/equity/revenue |
| **Double-Entry Bookkeeping** | Accounting system where every transaction affects at least two accounts |
| **Equity** | Owner's interest in the company (assets minus liabilities) |
| **Expense** | Cost incurred in the operation of the business |
| **Liability** | Company's debts or obligations |
| **Reefer** | Refrigerated cargo container |
| **Revenue** | Income earned from business operations |
| **Tanker** | Vessel designed to carry liquid cargo (oil, chemicals) |
| **TEU** | Twenty-foot Equivalent Unit (standard container size) |
| **Trial Balance** | Statement verifying that total debits equal total credits |

### 6.2 Acronyms

- **CoA**: Chart of Accounts
- **JE**: Journal Entry
- **IS**: Income Statement
- **TB**: Trial Balance
- **SRS**: System Requirements Specification
- **SPA**: Single Page Application
- **TEU**: Twenty-foot Equivalent Unit
- **YTD**: Year to Date

### 6.3 Sample Data

The system includes default sample data for demonstration:

- **4 Sample Vessels**: Various types and statuses
- **4 Sample Cargos**: Different types and statuses
- **3 Sample Maintenance Tasks**: Different statuses
- **1 Initial Journal Entry**: Capital investment entry

### 6.4 Change History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | December 2024 | Development Team | Initial SRS document |

### 6.5 Approval

**Prepared by**: Development Team  
**Reviewed by**: [To be filled]  
**Approved by**: [To be filled]  
**Date**: [To be filled]

---

## Document Control

**Document Status**: Final  
**Classification**: Internal Use  
**Distribution**: Project Team, Stakeholders  
**Next Review Date**: [To be determined]

---

*End of Document*
