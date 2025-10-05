// Tab switching
function switchTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));

    // Remove active class from all nav tabs
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(tab => tab.classList.remove('active'));

    // Show selected tab
    document.getElementById(tabName).classList.add('active');

    // Add active class to clicked nav tab
    event.target.classList.add('active');
}

// Modal functions
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
}

// View workflow details
function viewWorkflow(employeeName, type) {
    const modal = document.getElementById('workflowModal');
    const title = document.getElementById('workflowTitle');
    const content = document.getElementById('workflowContent');

    title.textContent = `${type === 'onboarding' ? 'Onboarding' : 'Exit'} Workflow - ${employeeName}`;

    const workflows = {
        onboarding: [
            { name: 'HR Documentation', status: 'completed', desc: 'Personal info, tax forms, contracts signed' },
            { name: 'IT Account Creation', status: 'completed', desc: 'Email, Slack, GitHub, VPN accounts created' },
            { name: 'Access Provisioning', status: 'completed', desc: 'Role-based access granted to systems' },
            { name: 'Equipment Order', status: 'completed', desc: 'Laptop and accessories ordered and shipped' },
            { name: 'Manager Assignment', status: 'completed', desc: 'Assigned to manager, 1:1 scheduled' },
            { name: 'Team Introduction', status: 'in-progress', desc: 'Introduction email sent to team' },
            { name: 'Workspace Setup', status: 'in-progress', desc: 'Desk assignment and setup coordination' },
            { name: 'Buddy Assignment', status: 'pending', desc: 'Assign onboarding buddy' },
            { name: 'Training Schedule', status: 'pending', desc: 'Schedule orientation and training sessions' },
            { name: 'Security Training', status: 'pending', desc: 'Complete mandatory security training' }
        ],
        offboarding: [
            { name: 'Exit Interview', status: 'completed', desc: 'Exit interview scheduled and conducted' },
            { name: 'Knowledge Transfer', status: 'in-progress', desc: 'Documentation and handoff sessions' },
            { name: 'Access Audit', status: 'in-progress', desc: 'Reviewing all system access' },
            { name: 'Equipment Return', status: 'pending', desc: 'Schedule return of company equipment' },
            { name: 'Account Deactivation', status: 'pending', desc: 'Scheduled for last working day' },
            { name: 'Access Revocation', status: 'pending', desc: 'Remove all system access' },
            { name: 'Email Forwarding', status: 'pending', desc: 'Setup email forwarding to manager' },
            { name: 'Final Payroll', status: 'pending', desc: 'Process final paycheck and benefits' },
            { name: 'Compliance Check', status: 'pending', desc: 'Verify all exit procedures completed' },
            { name: 'Departure Communication', status: 'pending', desc: 'Announce departure to team' }
        ]
    };

    const steps = workflows[type];
    let html = '<div class="workflow-timeline">';
    
    steps.forEach(step => {
        const statusClass = step.status === 'completed' ? 'completed' : '';
        const badge = step.status === 'completed' ? 'status-completed' : 
                     step.status === 'in-progress' ? 'status-in-progress' : 'status-pending';
        
        html += `
            <div class="workflow-step ${statusClass}">
                <h4>${step.name}</h4>
                <p>${step.desc}</p>
                <span class="status-badge ${badge}">${step.status.replace('-', ' ')}</span>
            </div>
        `;
    });

    html += '</div>';
    html += `
        <div style="margin-top: 20px; padding-top: 20px; border-top: 2px solid #f0f0f0;">
            <p style="color: #666; margin-bottom: 15px;">
                <strong>🤖 AI Insights:</strong> ${type === 'onboarding' ? 
                'This onboarding is progressing 15% faster than average. Equipment delivery confirmed for Oct 8.' :
                'Exit process on track. No security anomalies detected. Knowledge transfer sessions scheduled.'}
            </p>
            <button class="btn btn-primary" onclick="closeModal('workflowModal')">Close</button>
        </div>
    `;

    content.innerHTML = html;
    openModal('workflowModal');
}

// Form submissions
function submitOnboarding(event) {
    event.preventDefault();
    alert('✅ Onboarding initiated successfully!\n\n🤖 AI has automatically:\n• Created IT accounts\n• Ordered equipment\n• Scheduled orientation\n• Notified manager and team\n• Generated onboarding checklist');
    closeModal('newOnboardingModal');
    event.target.reset();
}

function submitOffboarding(event) {
    event.preventDefault();
    alert('✅ Exit process initiated successfully!\n\n🤖 AI has automatically:\n• Scheduled access revocation\n• Created equipment return request\n• Notified IT and HR teams\n• Generated exit checklist\n• Scheduled compliance review');
    closeModal('newOffboardingModal');
    event.target.reset();
}

function submitAutomation(event) {
    event.preventDefault();
    alert('✅ Automation workflow created successfully!\n\nThe workflow will be tested and activated within 24 hours.');
    closeModal('newAutomationModal');
    event.target.reset();
}

// Dashboard functions
function refreshDashboard() {
    alert('🔄 Dashboard refreshed!\n\nAll data is up to date as of ' + new Date().toLocaleString());
}

function generateInsights() {
    alert('🤖 AI is analyzing latest data...\n\nNew insights will be generated in 2-3 minutes.');
}

function runComplianceCheck() {
    alert('🔍 Running comprehensive compliance audit...\n\nThis may take a few minutes. You will be notified when complete.');
}

// Integration functions
function syncAllSystems() {
    alert('🔄 Syncing all systems...\n\n✓ HRIS (Workday)\n✓ Azure AD\n✓ Okta\n✓ Microsoft 365\n✓ Slack\n\nSync completed successfully!\nAll systems are up to date.');
}

function viewIntegrationDetails(system) {
    const details = {
        'HRIS': 'Workday HRIS Integration\n\nConnection: Active\nAPI Version: v35.2\nSync Frequency: Real-time\nData Points: Employee records, org structure, compensation\n\nLast successful sync: 2 minutes ago\n342 employee records synchronized',
        'AD': 'Active Directory / Azure AD\n\nConnection: Active\nTenant: company.onmicrosoft.com\nSync Method: Azure AD Connect\nManaged Accounts: 342\n\nAutomated Actions:\n• Account creation\n• Group membership\n• Password policies\n• Access provisioning',
        'Okta': 'Okta SSO Integration\n\nConnection: Active\nOrg ID: company.okta.com\nConnected Apps: 87\nActive Users: 342\n\nFeatures:\n• Single Sign-On\n• Multi-Factor Authentication\n• Lifecycle Management\n• API Access Management',
        'M365': 'Microsoft 365 Integration\n\nConnection: Active\nTenant: company.onmicrosoft.com\nLicenses: 342/500 assigned\n\nAutomated:\n• Email provisioning\n• Teams access\n• OneDrive setup\n• SharePoint permissions',
        'Slack': 'Slack Workspace Integration\n\nConnection: Active\nWorkspace: company.slack.com\nMembers: 342\nChannels: 87\n\nAutomated:\n• User provisioning\n• Channel assignments\n• App installations\n• Deprovisioning on exit',
        'Automation': 'Workflow Automation\n\nActive Workflows: 47\nExecutions Today: 2,847\nSuccess Rate: 99.2%\n\nTop Workflows:\n• New hire onboarding (12 actions)\n• Access provisioning (8 actions)\n• Equipment ordering (6 actions)\n• Exit management (15 actions)',
        'ITSM': 'IT Service Management\n\nConnection: Active\nPlatform: ServiceNow\nOpen Tickets: 23\nAuto-created Today: 8\n\nIntegrations:\n• Automatic ticket creation\n• Status updates\n• Assignment routing\n• SLA tracking',
        'AI': 'AI Analytics Engine\n\nStatus: Learning\nModels Active: 7\nPrediction Accuracy: 95.3%\nData Points Processed: 50,000+/day\n\nActive Models:\n• Hiring forecast\n• Attrition prediction\n• Risk scoring\n• Anomaly detection\n• Process optimization\n• Compliance monitoring'
    };
    
    alert(details[system] || 'Integration details not available');
}

// Simulate real-time updates
setInterval(() => {
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach(bar => {
        const currentWidth = parseInt(bar.style.width) || 0;
        if (currentWidth < 100 && Math.random() > 0.7) {
            bar.style.width = Math.min(currentWidth + Math.floor(Math.random() * 5), 100) + '%';
        }
    });
}, 5000);

// Initialize with some animation
window.addEventListener('load', () => {
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(stat => {
        stat.style.opacity = '0';
        stat.style.transform = 'translateY(20px)';
        setTimeout(() => {
            stat.style.transition = 'all 0.6s ease';
            stat.style.opacity = '1';
            stat.style.transform = 'translateY(0)';
        }, Math.random() * 500);
    });
});