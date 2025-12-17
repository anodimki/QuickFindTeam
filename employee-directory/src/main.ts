interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  jobTitle: string;
  email: string;
  department: string;
  imageUrl: string;
}

type ViewMode = 'grid' | 'table';

class EmployeeDirectory {
  private employees: Employee[] = [];
  private filteredEmployees: Employee[] = [];
  private currentView: ViewMode = 'grid';
  
  private container: HTMLElement;
  private searchInput: HTMLInputElement;
  private noResultsElement: HTMLElement;
  private gridViewBtn: HTMLButtonElement;
  private tableViewBtn: HTMLButtonElement;
  
  // Main department filter (Bonus 2)
  private departmentFilterMain: HTMLSelectElement;
  
  // Advanced search elements
  private departmentFilter: HTMLSelectElement;
  private jobTitleFilter: HTMLInputElement;
  private emailFilter: HTMLInputElement;
  private clearFiltersBtn: HTMLButtonElement;

  constructor() {
    this.container = document.getElementById('employeeContainer') as HTMLElement;
    this.searchInput = document.getElementById('searchInput') as HTMLInputElement;
    this.noResultsElement = document.getElementById('noResults') as HTMLElement;
    this.gridViewBtn = document.getElementById('gridViewBtn') as HTMLButtonElement;
    this.tableViewBtn = document.getElementById('tableViewBtn') as HTMLButtonElement;
    
    // Main department filter
    this.departmentFilterMain = document.getElementById('departmentFilterMain') as HTMLSelectElement;
    
    // Advanced search elements
    this.departmentFilter = document.getElementById('departmentFilter') as HTMLSelectElement;
    this.jobTitleFilter = document.getElementById('jobTitleFilter') as HTMLInputElement;
    this.emailFilter = document.getElementById('emailFilter') as HTMLInputElement;
    this.clearFiltersBtn = document.getElementById('clearFiltersBtn') as HTMLButtonElement;

    this.init();
  }

  private async init(): Promise<void> {
    await this.loadEmployees();
    this.populateDepartmentFilter();
    this.setupEventListeners();
    this.render();
  }

  private async loadEmployees(): Promise<void> {
    try {
      const response = await fetch('/data.json');
      if (!response.ok) {
        throw new Error('Failed to load employee data');
      }
      this.employees = await response.json();
      this.filteredEmployees = [...this.employees];
    } catch (error) {
      console.error('Error loading employees:', error);
      this.employees = [];
      this.filteredEmployees = [];
    }
  }

  private populateDepartmentFilter(): void {
    const departments = new Set<string>();
    this.employees.forEach(employee => {
      departments.add(employee.department);
    });

    const sortedDepartments = Array.from(departments).sort();
    
    // Populate main department filter (Bonus 2)
    sortedDepartments.forEach(dept => {
      const option = document.createElement('option');
      option.value = dept;
      option.textContent = dept;
      this.departmentFilterMain.appendChild(option);
    });
    
    // Populate advanced search department filter
    sortedDepartments.forEach(dept => {
      const option = document.createElement('option');
      option.value = dept;
      option.textContent = dept;
      this.departmentFilter.appendChild(option);
    });
  }

  private setupEventListeners(): void {
    this.searchInput.addEventListener('input', () => {
      this.applyFilters();
    });

    this.gridViewBtn.addEventListener('click', () => {
      this.switchView('grid');
    });

    this.tableViewBtn.addEventListener('click', () => {
      this.switchView('table');
    });

    // Main department filter (Bonus 2) - syncs with advanced filter
    this.departmentFilterMain.addEventListener('change', () => {
      this.departmentFilter.value = this.departmentFilterMain.value;
      this.applyFilters();
    });

    // Advanced search event listeners
    this.departmentFilter.addEventListener('change', () => {
      this.departmentFilterMain.value = this.departmentFilter.value;
      this.applyFilters();
    });

    this.jobTitleFilter.addEventListener('input', () => {
      this.applyFilters();
    });

    this.emailFilter.addEventListener('input', () => {
      this.applyFilters();
    });

    this.clearFiltersBtn.addEventListener('click', () => {
      this.clearAllFilters();
    });
  }

  private applyFilters(): void {
    const searchTerm = this.searchInput.value.toLowerCase().trim();
    const selectedDepartment = this.departmentFilter.value;
    const jobTitleTerm = this.jobTitleFilter.value.toLowerCase().trim();
    const emailTerm = this.emailFilter.value.toLowerCase().trim();

    this.filteredEmployees = this.employees.filter(employee => {
      // Name search filter
      const matchesName = searchTerm === '' || 
        employee.firstName.toLowerCase().includes(searchTerm) || 
        employee.lastName.toLowerCase().includes(searchTerm);

      // Department filter
      const matchesDepartment = selectedDepartment === '' || 
        employee.department === selectedDepartment;

      // Job title filter
      const matchesJobTitle = jobTitleTerm === '' || 
        employee.jobTitle.toLowerCase().includes(jobTitleTerm);

      // Email filter
      const matchesEmail = emailTerm === '' || 
        employee.email.toLowerCase().includes(emailTerm);

      return matchesName && matchesDepartment && matchesJobTitle && matchesEmail;
    });

    this.render();
  }

  private clearAllFilters(): void {
    this.searchInput.value = '';
    this.departmentFilterMain.value = '';
    this.departmentFilter.value = '';
    this.jobTitleFilter.value = '';
    this.emailFilter.value = '';
    this.applyFilters();
  }

  private switchView(view: ViewMode): void {
    this.currentView = view;
    
    if (view === 'grid') {
      this.container.className = 'employee-grid';
      this.gridViewBtn.classList.add('active');
      this.tableViewBtn.classList.remove('active');
    } else {
      this.container.className = 'employee-table';
      this.tableViewBtn.classList.add('active');
      this.gridViewBtn.classList.remove('active');
    }

    this.render();
  }

  private render(): void {
    if (this.filteredEmployees.length === 0) {
      this.container.innerHTML = '';
      this.noResultsElement.classList.remove('hidden');
      return;
    }

    this.noResultsElement.classList.add('hidden');

    if (this.currentView === 'grid') {
      this.renderGrid();
    } else {
      this.renderTable();
    }
  }

  private renderGrid(): void {
    const cardsHTML = this.filteredEmployees.map(employee => this.createCardHTML(employee)).join('');
    this.container.innerHTML = cardsHTML;
  }

  private renderTable(): void {
    const rowsHTML = this.filteredEmployees.map(employee => this.createRowHTML(employee)).join('');
    this.container.innerHTML = `
      <div class="table-header">
        <div class="table-cell">Employee</div>
        <div class="table-cell">Job Title</div>
        <div class="table-cell">Email</div>
        <div class="table-cell">Department</div>
      </div>
      ${rowsHTML}
    `;
  }

  private createCardHTML(employee: Employee): string {
    return `
      <div class="employee-card">
        <div class="card-image-wrapper">
          <img 
            src="${employee.imageUrl}" 
            alt="${employee.firstName} ${employee.lastName}"
            class="card-image"
          >
        </div>
        <div class="card-content">
          <h3 class="card-name">${employee.firstName} ${employee.lastName}</h3>
          <p class="card-title">${employee.jobTitle}</p>
          <a href="mailto:${employee.email}" class="card-email">${employee.email}</a>
          <p class="card-department">${employee.department}</p>
        </div>
      </div>
    `;
  }

  private createRowHTML(employee: Employee): string {
    return `
      <div class="table-row">
        <div class="table-cell employee-info">
          <img 
            src="${employee.imageUrl}" 
            alt="${employee.firstName} ${employee.lastName}"
            class="table-image"
          >
          <div class="employee-name">
            <span class="name-text">${employee.firstName} ${employee.lastName}</span>
          </div>
        </div>
        <div class="table-cell">${employee.jobTitle}</div>
        <div class="table-cell">
          <a href="mailto:${employee.email}" class="table-email">${employee.email}</a>
        </div>
        <div class="table-cell">${employee.department}</div>
      </div>
    `;
  }
}

// Initialize the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new EmployeeDirectory();
});
