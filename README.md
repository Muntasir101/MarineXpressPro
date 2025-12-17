# MarineMaster Pro - Shipping Management System

A comprehensive web-based shipping management application for managing vessel fleets, cargo operations, maintenance, and accounting.

## Project Structure

```
MavenXpress/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # All application styles
├── js/
│   ├── app.js              # Application entry point
│   ├── data/
│   │   └── dataManager.js  # Centralized data management
│   ├── utils/
│   │   ├── storage.js      # localStorage utilities
│   │   ├── notifications.js # Toast notification system
│   │   └── helpers.js      # Common utility functions
│   └── modules/
│       ├── navigation.js   # Navigation and routing
│       ├── dashboard.js   # Dashboard module
│       ├── fleet.js       # Fleet management module
│       ├── cargo.js       # Cargo operations module
│       ├── maintenance.js # Maintenance module
│       └── accounting.js  # Accounting module
└── README.md              # This file
```

## Modules and Functionalities

### 1. Dashboard Module (`js/modules/dashboard.js`)

**Purpose**: Provides an overview of key metrics and recent activities.

**Functionalities**:
- **Statistics Display**
  - Total vessels count
  - Total cargo shipments count
  - Vessels currently in port
  - Active maintenance tasks count
- **Recent Cargo Operations Table**
  - Displays the 5 most recent cargo operations
  - Shows cargo ID, assigned vessel, origin, destination, and status
  - Quick navigation to full cargo list
- **Real-time Updates**
  - Automatically refreshes when data changes
  - Updates statistics from all modules

### 2. Fleet Management Module (`js/modules/fleet.js`)

**Purpose**: Manages vessel fleet operations and information.

**Functionalities**:
- **Vessel Registration**
  - Add new vessels with details:
    - Vessel name
    - Type (Container Ship, Bulk Carrier, Tanker, Ro-Ro Vessel)
    - Year built
    - Capacity (TEU)
    - Flag
    - Current location
    - Status (Active, Inactive, Maintenance)
- **Vessel Listing**
  - Display all vessels in a table format
  - Shows: Name, Type, Year, Capacity, Location, Status
- **Search and Filter**
  - Search vessels by name
  - Filter by vessel type
  - Filter by status
- **Vessel Management**
  - View vessel details
  - Edit vessel information
  - Delete vessels
- **Status Tracking**
  - Track vessel status (Active, Inactive, Maintenance)
  - Automatic status updates based on maintenance schedules

### 3. Cargo Operations Module (`js/modules/cargo.js`)

**Purpose**: Manages cargo booking, allocation, and load/unload operations.

**Functionalities**:
- **Cargo Booking**
  - Create new cargo bookings
  - Fields: Cargo type (Container, Bulk, Liquid, Reefer), Weight, Origin, Destination
  - Automatic cargo ID generation
  - Status: Booked (initially)
- **Cargo Allocation**
  - Allocate booked cargo to vessels
  - Select cargo and vessel from dropdowns
  - Set loading date and estimated arrival
  - Status changes to "Loading" upon allocation
- **Load/Unload Operations**
  - Record loading operations
  - Record unloading operations
  - Track operation status (Scheduled, In Progress, Completed)
  - Automatic status updates:
    - Loading completed → Status: "In Transit"
    - Unloading completed → Status: "Delivered"
- **Cargo Management**
  - View all cargo in a comprehensive table
  - Shows: ID, Type, Weight, Origin, Destination, Status, Assigned Vessel
  - Edit cargo information
  - Delete cargo records
- **Dynamic Dropdowns**
  - Cargo dropdowns populated with available/unallocated cargo
  - Vessel dropdowns show only active vessels

### 4. Maintenance Module (`js/modules/maintenance.js`)

**Purpose**: Manages vessel maintenance scheduling and tracking.

**Functionalities**:
- **Maintenance Scheduling**
  - Schedule new maintenance tasks
  - Fields: Vessel, Maintenance type, Scheduled date, Duration, Estimated cost, Description
  - Maintenance types: Engine Maintenance, Hull Cleaning, Navigation System, Other
  - Automatic vessel status update to "Maintenance"
- **Maintenance Tracking**
  - **Upcoming Tab**: Shows scheduled maintenance tasks
    - Vessel, Type, Scheduled date, Duration, Status
    - Actions: Start maintenance, Edit, Delete
  - **In Progress Tab**: Shows active maintenance
    - Vessel, Type, Start date, Estimated completion, Status
    - Actions: Complete maintenance, Edit
  - **History Tab**: Shows completed maintenance
    - Vessel, Type, Completed date, Duration, Cost
    - View details
- **Maintenance Workflow**
  - Start scheduled maintenance → Status: "In Progress"
  - Complete maintenance → Status: "Completed"
  - Automatic vessel status restoration to "Active" upon completion
- **Cost Tracking**
  - Track estimated and actual maintenance costs
  - Display in history for financial analysis

### 5. Accounting Module (`js/modules/accounting.js`)

**Purpose**: Financial tracking and reporting for vessel operations.

**Functionalities**:
- **Financial Summary Cards**
  - Total Revenue: Sum of all vessel revenues
  - Operating Costs: Sum of all expenses (Fuel, Maintenance, Port Fees, Crew)
  - Net Profit: Revenue minus expenses
- **Revenue Tracking**
  - Quarterly revenue breakdown by vessel
  - Q1, Q2, Q3, Q4 revenue per vessel
  - Total revenue per vessel
  - Revenue table with all vessels
- **Expense Tracking**
  - Expense categories:
    - Fuel costs
    - Maintenance costs
    - Port fees
    - Crew costs
  - Quarterly breakdown for each category
  - Total expenses per category
- **Profitability Analysis**
  - Revenue per vessel
  - Expenses per vessel (calculated as 40% of revenue)
  - Profit per vessel
  - Profit margin percentage per vessel
- **Report Generation**
  - Generate financial reports (placeholder for future implementation)

### 6. Navigation Module (`js/modules/navigation.js`)

**Purpose**: Handles application navigation and UI state management.

**Functionalities**:
- **Section Navigation**
  - Switch between main sections (Dashboard, Fleet, Cargo, Maintenance, Accounting)
  - Update active navigation item
  - Update page title
  - Auto-refresh section data on navigation
- **Tab Navigation**
  - Switch between tabs within sections
  - Show/hide tab content
  - Maintain active tab state
- **Modal Management**
  - Open/close modals (Vessel registration, Maintenance scheduling)
  - Close modals on outside click
  - Reset forms on modal open

### 7. Data Manager (`js/data/dataManager.js`)

**Purpose**: Centralized data management and state.

**Functionalities**:
- **Data Storage**
  - Vessels collection
  - Cargos collection
  - Maintenance tasks collection
  - Accounting data (revenue and expenses)
- **Data Operations**
  - CRUD operations for all entities
  - Data initialization from localStorage
  - Data persistence to localStorage
- **Default Data**
  - Pre-populated with sample data for demonstration
- **Data Access Methods**
  - `getVessels()`, `addVessel()`, `updateVessel()`, `deleteVessel()`, `getVesselById()`
  - `getCargos()`, `addCargo()`, `updateCargo()`, `deleteCargo()`, `getCargoById()`
  - `getMaintenanceTasks()`, `addMaintenanceTask()`, `updateMaintenanceTask()`, `deleteMaintenanceTask()`, `getMaintenanceTaskById()`
  - `getAccountingData()`

### 8. Utility Modules

#### Storage Utility (`js/utils/storage.js`)
- Save all application data to localStorage
- Load data from localStorage
- Automatic data persistence

#### Notifications Utility (`js/utils/notifications.js`)
- Toast notification system
- Success and error notifications
- Auto-dismiss after 3 seconds

#### Helpers Utility (`js/utils/helpers.js`)
- Generate unique IDs with prefixes
- Date formatting utilities
- Status class name conversion for CSS

## Key Features

### Data Persistence
- All data stored in browser localStorage
- Automatic save on data changes
- Data persists across browser sessions

### Responsive Design
- Mobile-friendly layout
- Adaptive sidebar (collapses on smaller screens)
- Responsive tables and forms
- Touch-friendly interface

### User Experience
- Toast notifications for user feedback
- Modal dialogs for forms
- Tab-based navigation within sections
- Search and filter capabilities
- Status indicators with color coding

### Status Management
- Automatic status updates based on operations
- Status synchronization across modules
- Visual status indicators (Active, Inactive, Pending, Maintenance, etc.)

## Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables, Flexbox, Grid
- **Vanilla JavaScript**: No frameworks, pure ES6+ JavaScript
- **Font Awesome**: Icon library
- **localStorage**: Client-side data persistence

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Getting Started

1. Open `index.html` in a web browser
2. The application will initialize with default sample data
3. Navigate between sections using the sidebar
4. All data is automatically saved to localStorage

## Future Enhancements

- Backend API integration
- User authentication and authorization
- Advanced reporting and analytics
- Export functionality (PDF, Excel)
- Real-time updates
- Multi-user support
- Advanced search and filtering
- Data visualization (charts and graphs)
- Email notifications
- Document management

## License

This project is for demonstration purposes.

