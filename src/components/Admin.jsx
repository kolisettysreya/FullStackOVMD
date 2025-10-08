import React, { useState } from 'react';

const VotingDashboard = ({ onLogout,userData }) => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const displayname = userData?.fullName || "Admin User";
  
  // Election requests management
  const [electionRequests, setElectionRequests] = useState([
    {
      id: 1,
      title: "Student Council Elections 2025",
      organizer: "John Smith",
      organizerId: 1,
      submittedDate: "2025-01-15",
      startDate: "2025-03-01",
      endDate: "2025-03-05",
      expectedVoters: 500,
      status: "pending",
      description: "Annual student council elections for academic year 2025-2026"
    },
    {
      id: 2,
      title: "Department Representative Election",
      organizer: "Sarah Johnson",
      organizerId: 2,
      submittedDate: "2025-01-20",
      startDate: "2025-02-15",
      endDate: "2025-02-18",
      expectedVoters: 200,
      status: "approved",
      description: "Election for department representatives"
    },
    {
      id: 3,
      title: "Sports Committee Election",
      organizer: "Mike Wilson",
      organizerId: 3,
      submittedDate: "2025-01-18",
      startDate: "2025-03-10",
      endDate: "2025-03-12",
      expectedVoters: 150,
      status: "rejected",
      description: "Annual sports committee member selection"
    }
  ]);

  // Active elections
  const [activeElections, setActiveElections] = useState([
    {
      id: 2,
      title: "Department Representative Election",
      organizer: "Sarah Johnson",
      startDate: "2025-02-15",
      endDate: "2025-02-18",
      totalVoters: 200,
      votedCount: 145,
      status: "active"
    }
  ]);

  // Archived elections
  const [archivedElections, setArchivedElections] = useState([
    {
      id: 101,
      title: "Annual Sports Committee Election 2024",
      organizer: "Tom Rodriguez",
      startDate: "2024-12-10",
      endDate: "2024-12-15",
      totalVoters: 450,
      votedCount: 420,
      status: "completed",
      winner: "Tom Rodriguez"
    }
  ]);

  // Organizers management
  const [organizers, setOrganizers] = useState([
    {
      id: 1,
      name: "John Smith",
      email: "john.smith@university.edu",
      department: "Computer Science",
      joinDate: "2024-09-01",
      status: "active",
      electionsCount: 2
    },
    {
      id: 2,
      name: "Sarah Johnson",
      email: "sarah.johnson@university.edu",
      department: "Business Administration",
      joinDate: "2024-08-15",
      status: "active",
      electionsCount: 1
    },
    {
      id: 3,
      name: "Mike Wilson",
      email: "mike.wilson@university.edu",
      department: "Sports Department",
      joinDate: "2024-10-01",
      status: "inactive",
      electionsCount: 0
    }
  ]);

  // Voters management
  const [voters, setVoters] = useState([
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice@student.edu",
      voterID: "V001",
      department: "Computer Science",
      status: "active",
      electionsParticipated: 3
    },
    {
      id: 2,
      name: "Bob Smith",
      email: "bob@student.edu",
      voterID: "V002",
      department: "Business",
      status: "active",
      electionsParticipated: 2
    },
    {
      id: 3,
      name: "Charlie Brown",
      email: "charlie@student.edu",
      voterID: "V003",
      department: "Engineering",
      status: "inactive",
      electionsParticipated: 1
    }
  ]);

  // Modal states
  const [showOrganizerModal, setShowOrganizerModal] = useState(false);
  const [showVoterModal, setShowVoterModal] = useState(false);
  const [newOrganizer, setNewOrganizer] = useState({ name: '', email: '', department: '' });
  const [newVoter, setNewVoter] = useState({ name: '', email: '', voterID: '', department: '' });

  const sidebarItems = {
    adminManagement: [
      { id: 'electionrequests', icon: '📝', label: 'Election Requests' },
      { id: 'activeelections', icon: '🗳️', label: 'Active Elections' },
      { id: 'archivedelections', icon: '📂', label: 'Archived Elections' }
    ],
    userManagement: [
      { id: 'organizerlist', icon: '🧑‍💼', label: 'Organizers' },
      { id: 'voterlist', icon: '👥', label: 'Voters' },
      { id: 'roles', icon: '⚖️', label: 'Role Assignment' }
    ],
    results: [
      { id: 'resultsdashboard', icon: '📊', label: 'Dashboard' },
      { id: 'electionresults', icon: '📜', label: 'Election Results' }
    ]
  };

  // Handle election request actions
  const handleApproveRequest = (requestId) => {
    setElectionRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: 'approved' } : req
    ));
    
    // Move to active elections
    const approvedRequest = electionRequests.find(req => req.id === requestId);
    if (approvedRequest) {
      setActiveElections(prev => [...prev, {
        ...approvedRequest,
        totalVoters: approvedRequest.expectedVoters,
        votedCount: 0,
        status: 'active'
      }]);
    }
  };

  const handleRejectRequest = (requestId) => {
    setElectionRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: 'rejected' } : req
    ));
  };

  // Handle organizer actions
  const handleAddOrganizer = () => {
    if (newOrganizer.name && newOrganizer.email && newOrganizer.department) {
      setOrganizers(prev => [...prev, {
        id: prev.length + 1,
        ...newOrganizer,
        joinDate: new Date().toISOString().split('T')[0],
        status: 'active',
        electionsCount: 0
      }]);
      setNewOrganizer({ name: '', email: '', department: '' });
      setShowOrganizerModal(false);
    }
  };

  const handleToggleOrganizerStatus = (organizerId) => {
    setOrganizers(prev => prev.map(org => 
      org.id === organizerId 
        ? { ...org, status: org.status === 'active' ? 'inactive' : 'active' }
        : org
    ));
  };

  // Handle voter actions
  const handleAddVoter = () => {
    if (newVoter.name && newVoter.email && newVoter.voterID && newVoter.department) {
      setVoters(prev => [...prev, {
        id: prev.length + 1,
        ...newVoter,
        status: 'active',
        electionsParticipated: 0
      }]);
      setNewVoter({ name: '', email: '', voterID: '', department: '' });
      setShowVoterModal(false);
    }
  };

  const handleToggleVoterStatus = (voterId) => {
    setVoters(prev => prev.map(voter => 
      voter.id === voterId 
        ? { ...voter, status: voter.status === 'active' ? 'inactive' : 'active' }
        : voter
    ));
  };

  const styles = {
    dashboardContainer: {
      height: '100vh',
      width: '100vw',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      backgroundColor: 'hsla(202, 11%, 86%, 1.00)'
    },
    headerBar: {
      backgroundColor: '#dc3545',
      color: 'white',
      padding: '0.75rem 1.5rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      position: 'relative',
      zIndex: 10
    },
    headerLeft: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem'
    },
    logo: {
      fontSize: '1.25rem',
      fontWeight: 'bold'
    },
    headerRight: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    profileContainer: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      cursor: 'pointer'
    },
    userAvatar: {
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      backgroundColor: 'rgba(255,255,255,0.2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    dashboardBody: {
      display: 'flex',
      flex: 1,
      overflow: 'hidden',
      backgroundColor: '#f8f9fa'
    },
    sidebar: {
      width: '250px',
      backgroundColor: '#2c3e50',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '2px 0 4px rgba(0,0,0,0.1)',
      position: 'relative',
      zIndex: 5
    },
    userProfile: {
      padding: '1.5rem',
      borderBottom: '1px solid #34495e',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem'
    },
    profileAvatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: '#34495e',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    profileInfo: {
      flex: 1
    },
    profileName: {
      fontWeight: '600',
      marginBottom: '0.25rem'
    },
    profileStatus: {
      fontSize: '0.875rem',
      color: '#27ae60',
      display: 'flex',
      alignItems: 'center',
      gap: '0.25rem'
    },
    sidebarNav: {
      flex: 1,
      padding: '1rem 0'
    },
    navSection: {
      marginBottom: '1.5rem'
    },
    navSectionTitle: {
      fontSize: '0.75rem',
      fontWeight: '600',
      color: '#95a5a6',
      padding: '0 1.5rem',
      marginBottom: '0.5rem',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    },
    navItem: {
      width: '100%',
      padding: '0.75rem 1.5rem',
      border: 'none',
      background: '#2c3e50',
      textAlign: 'left',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      cursor: 'pointer',
      transition: 'background-color 0.2s',
      fontSize: '0.875rem',
      color: 'white'
    },
    navItemActive: {
      backgroundColor: '#34495e',
      borderRight: '3px solid #dc3545'
    },
    navIcon: {
      fontSize: '1rem'
    },
    mainContent: {
      flex: 1,
      overflow: 'auto',
      backgroundColor: '#f8f9fa'
    },
    contentContainer: {
      padding: '2rem',
      backgroundColor: '#f8f9fa',
      minHeight: '100%'
    },
    contentHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '2rem'
    },
    breadcrumb: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      color: '#6c757d',
      fontSize: '0.875rem'
    },
    breadcrumbHome: {
      color: '#007bff'
    },
    // Table styles
    tableContainer: {
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '1.5rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      marginBottom: '2rem'
    },
    tableHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '1.5rem'
    },
    addButton: {
      backgroundColor: '#28a745',
      color: 'white',
      border: 'none',
      padding: '0.5rem 1rem',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '0.875rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse'
    },
    tableHeaderCell: {
      padding: '0.75rem',
      backgroundColor: '#f8f9fa',
      borderBottom: '2px solid #dee2e6',
      textAlign: 'left',
      fontWeight: '600'
    },
    tableCell: {
      padding: '0.75rem',
      borderBottom: '1px solid #dee2e6'
    },
    // Status badges
    statusPending: {
      backgroundColor: '#ffc107',
      color: '#856404',
      padding: '0.25rem 0.5rem',
      borderRadius: '12px',
      fontSize: '0.875rem',
      fontWeight: '500'
    },
    statusApproved: {
      backgroundColor: '#28a745',
      color: 'white',
      padding: '0.25rem 0.5rem',
      borderRadius: '12px',
      fontSize: '0.875rem',
      fontWeight: '500'
    },
    statusRejected: {
      backgroundColor: '#dc3545',
      color: 'white',
      padding: '0.25rem 0.5rem',
      borderRadius: '12px',
      fontSize: '0.875rem',
      fontWeight: '500'
    },
    statusActive: {
      backgroundColor: '#d4edda',
      color: '#155724',
      padding: '0.25rem 0.5rem',
      borderRadius: '4px',
      fontSize: '0.875rem'
    },
    statusInactive: {
      backgroundColor: '#f8d7da',
      color: '#721c24',
      padding: '0.25rem 0.5rem',
      borderRadius: '4px',
      fontSize: '0.875rem'
    },
    statusCompleted: {
      backgroundColor: '#d1ecf1',
      color: '#0c5460',
      padding: '0.25rem 0.5rem',
      borderRadius: '4px',
      fontSize: '0.875rem'
    },
    // Action buttons
    actionButton: {
      padding: '0.25rem 0.5rem',
      margin: '0 0.25rem',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '0.8rem'
    },
    approveButton: {
      backgroundColor: '#28a745',
      color: 'white'
    },
    rejectButton: {
      backgroundColor: '#dc3545',
      color: 'white'
    },
    viewButton: {
      backgroundColor: '#007bff',
      color: 'white'
    },
    toggleButton: {
      backgroundColor: '#6c757d',
      color: 'white'
    },
    // Modal styles
    modal: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    },
    modalContent: {
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '8px',
      width: '400px',
      maxWidth: '90%'
    },
    modalHeader: {
      fontSize: '1.5rem',
      fontWeight: '600',
      marginBottom: '1.5rem'
    },
    formGroup: {
      marginBottom: '1rem'
    },
    label: {
      display: 'block',
      marginBottom: '0.5rem',
      fontWeight: '500',
      color: '#333'
    },
    input: {
      width: '100%',
      padding: '0.75rem',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '1rem',
      boxSizing: 'border-box'
    },
    modalActions: {
      display: 'flex',
      gap: '1rem',
      justifyContent: 'flex-end',
      marginTop: '2rem'
    },
    btnSecondary: {
      padding: '0.75rem 1.5rem',
      border: '1px solid #6c757d',
      backgroundColor: 'white',
      color: '#6c757d',
      borderRadius: '4px',
      cursor: 'pointer'
    },
    btnPrimary: {
      padding: '0.75rem 1.5rem',
      border: 'none',
      backgroundColor: '#007bff',
      color: 'white',
      borderRadius: '4px',
      cursor: 'pointer'
    },
    profileDropdown: {
      position: 'absolute',
      top: '100%',
      right: '0',
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      minWidth: '200px',
      zIndex: 1000,
      marginTop: '0.5rem'
    },
    dropdownItem: {
      padding: '0.75rem 1rem',
      cursor: 'pointer',
      borderBottom: '1px solid #eee',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      color: '#333',
      transition: 'background-color 0.2s'
    }
  };

  const renderElectionRequests = () => (
    <div style={styles.contentContainer}>
      <div style={styles.contentHeader}>
        <h2>Election Requests</h2>
        <div style={styles.breadcrumb}>
          <span style={styles.breadcrumbHome}>🏠 Home</span>
          <span>›</span>
          <span>Admin Management</span>
          <span>›</span>
          <span>Election Requests</span>
        </div>
      </div>

      <div style={styles.tableContainer}>
        <div style={styles.tableHeader}>
          <h3>Pending & Recent Requests ({electionRequests.length})</h3>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeaderCell}>Title</th>
              <th style={styles.tableHeaderCell}>Organizer</th>
              <th style={styles.tableHeaderCell}>Submitted</th>
              <th style={styles.tableHeaderCell}>Duration</th>
              <th style={styles.tableHeaderCell}>Expected Voters</th>
              <th style={styles.tableHeaderCell}>Status</th>
              <th style={styles.tableHeaderCell}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {electionRequests.map(request => (
              <tr key={request.id}>
                <td style={styles.tableCell}>{request.title}</td>
                <td style={styles.tableCell}>{request.organizer}</td>
                <td style={styles.tableCell}>{request.submittedDate}</td>
                <td style={styles.tableCell}>{request.startDate} to {request.endDate}</td>
                <td style={styles.tableCell}>{request.expectedVoters}</td>
                <td style={styles.tableCell}>
                  <span style={
                    request.status === 'pending' ? styles.statusPending :
                    request.status === 'approved' ? styles.statusApproved :
                    styles.statusRejected
                  }>
                    {request.status.toUpperCase()}
                  </span>
                </td>
                <td style={styles.tableCell}>
                  {request.status === 'pending' && (
                    <>
                      <button 
                        style={{...styles.actionButton, ...styles.approveButton}}
                        onClick={() => handleApproveRequest(request.id)}
                      >
                        Approve
                      </button>
                      <button 
                        style={{...styles.actionButton, ...styles.rejectButton}}
                        onClick={() => handleRejectRequest(request.id)}
                      >
                        Reject
                      </button>
                    </>
                  )}
                  <button style={{...styles.actionButton, ...styles.viewButton}}>
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderActiveElections = () => (
    <div style={styles.contentContainer}>
      <div style={styles.contentHeader}>
        <h2>Active Elections</h2>
        <div style={styles.breadcrumb}>
          <span style={styles.breadcrumbHome}>🏠 Home</span>
          <span>›</span>
          <span>Admin Management</span>
          <span>›</span>
          <span>Active Elections</span>
        </div>
      </div>

      <div style={styles.tableContainer}>
        <div style={styles.tableHeader}>
          <h3>Currently Running Elections ({activeElections.length})</h3>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeaderCell}>Title</th>
              <th style={styles.tableHeaderCell}>Organizer</th>
              <th style={styles.tableHeaderCell}>Duration</th>
              <th style={styles.tableHeaderCell}>Participation</th>
              <th style={styles.tableHeaderCell}>Status</th>
              <th style={styles.tableHeaderCell}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {activeElections.map(election => (
              <tr key={election.id}>
                <td style={styles.tableCell}>{election.title}</td>
                <td style={styles.tableCell}>{election.organizer}</td>
                <td style={styles.tableCell}>{election.startDate} to {election.endDate}</td>
                <td style={styles.tableCell}>
                  {election.votedCount}/{election.totalVoters} 
                  ({Math.round((election.votedCount/election.totalVoters)*100)}%)
                </td>
                <td style={styles.tableCell}>
                  <span style={styles.statusActive}>ACTIVE</span>
                </td>
                <td style={styles.tableCell}>
                  <button style={{...styles.actionButton, ...styles.viewButton}}>
                    Monitor
                  </button>
                  <button style={{...styles.actionButton, ...styles.rejectButton}}>
                    End Early
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderArchivedElections = () => (
    <div style={styles.contentContainer}>
      <div style={styles.contentHeader}>
        <h2>Archived Elections</h2>
        <div style={styles.breadcrumb}>
          <span style={styles.breadcrumbHome}>🏠 Home</span>
          <span>›</span>
          <span>Admin Management</span>
          <span>›</span>
          <span>Archived Elections</span>
        </div>
      </div>

      <div style={styles.tableContainer}>
        <div style={styles.tableHeader}>
          <h3>Completed Elections ({archivedElections.length})</h3>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeaderCell}>Title</th>
              <th style={styles.tableHeaderCell}>Organizer</th>
              <th style={styles.tableHeaderCell}>Completed</th>
              <th style={styles.tableHeaderCell}>Participation</th>
              <th style={styles.tableHeaderCell}>Winner</th>
              <th style={styles.tableHeaderCell}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {archivedElections.map(election => (
              <tr key={election.id}>
                <td style={styles.tableCell}>{election.title}</td>
                <td style={styles.tableCell}>{election.organizer}</td>
                <td style={styles.tableCell}>{election.endDate}</td>
                <td style={styles.tableCell}>
                  {election.votedCount}/{election.totalVoters} 
                  ({Math.round((election.votedCount/election.totalVoters)*100)}%)
                </td>
                <td style={styles.tableCell}>{election.winner}</td>
                <td style={styles.tableCell}>
                  <button style={{...styles.actionButton, ...styles.viewButton}}>
                    View Results
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderOrganizers = () => (
    <div style={styles.contentContainer}>
      <div style={styles.contentHeader}>
        <h2>Organizers Management</h2>
        <div style={styles.breadcrumb}>
          <span style={styles.breadcrumbHome}>🏠 Home</span>
          <span>›</span>
          <span>User Management</span>
          <span>›</span>
          <span>Organizers</span>
        </div>
      </div>

      <div style={styles.tableContainer}>
        <div style={styles.tableHeader}>
          <h3>Registered Organizers ({organizers.length})</h3>
          <button 
            style={styles.addButton}
            onClick={() => setShowOrganizerModal(true)}
          >
            + Add Organizer
          </button>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeaderCell}>Name</th>
              <th style={styles.tableHeaderCell}>Email</th>
              <th style={styles.tableHeaderCell}>Department</th>
              <th style={styles.tableHeaderCell}>Join Date</th>
              <th style={styles.tableHeaderCell}>Elections</th>
              <th style={styles.tableHeaderCell}>Status</th>
              <th style={styles.tableHeaderCell}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {organizers.map(organizer => (
              <tr key={organizer.id}>
                <td style={styles.tableCell}>{organizer.name}</td>
                <td style={styles.tableCell}>{organizer.email}</td>
                <td style={styles.tableCell}>{organizer.department}</td>
                <td style={styles.tableCell}>{organizer.joinDate}</td>
                <td style={styles.tableCell}>{organizer.electionsCount}</td>
                <td style={styles.tableCell}>
                  <span style={organizer.status === 'active' ? styles.statusActive : styles.statusInactive}>
                    {organizer.status.toUpperCase()}
                  </span>
                </td>
                <td style={styles.tableCell}>
                  <button 
                    style={{...styles.actionButton, ...styles.toggleButton}}
                    onClick={() => handleToggleOrganizerStatus(organizer.id)}
                  >
                    {organizer.status === 'active' ? 'Deactivate' : 'Activate'}
                  </button>
                  <button style={{...styles.actionButton, ...styles.viewButton}}>
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showOrganizerModal && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <h3 style={styles.modalHeader}>Add New Organizer</h3>
            <div style={styles.formGroup}>
              <label style={styles.label}>Full Name</label>
              <input 
                style={styles.input}
                type="text"
                value={newOrganizer.name}
                onChange={(e) => setNewOrganizer({...newOrganizer, name: e.target.value})}
                placeholder="Enter organizer name"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Email</label>
              <input 
                style={styles.input}
                type="email"
                value={newOrganizer.email}
                onChange={(e) => setNewOrganizer({...newOrganizer, email: e.target.value})}
                placeholder="Enter email address"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Department</label>
              <input 
                style={styles.input}
                type="text"
                value={newOrganizer.department}
                onChange={(e) => setNewOrganizer({...newOrganizer, department: e.target.value})}
                placeholder="Enter department"
              />
            </div>
            <div style={styles.modalActions}>
              <button 
                style={styles.btnSecondary}
                onClick={() => setShowOrganizerModal(false)}
              >
                Cancel
              </button>
              <button 
                style={styles.btnPrimary}
                onClick={handleAddOrganizer}
              >
                Add Organizer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderVoters = () => (
    <div style={styles.contentContainer}>
      <div style={styles.contentHeader}>
        <h2>Voters Management</h2>
        <div style={styles.breadcrumb}>
          <span style={styles.breadcrumbHome}>🏠 Home</span>
          <span>›</span>
          <span>User Management</span>
          <span>›</span>
          <span>Voters</span>
        </div>
      </div>

      <div style={styles.tableContainer}>
        <div style={styles.tableHeader}>
          <h3>Registered Voters ({voters.length})</h3>
          <button 
            style={styles.addButton}
            onClick={() => setShowVoterModal(true)}
          >
            + Add Voter
          </button>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeaderCell}>Voter ID</th>
              <th style={styles.tableHeaderCell}>Name</th>
              <th style={styles.tableHeaderCell}>Email</th>
              <th style={styles.tableHeaderCell}>Department</th>
              <th style={styles.tableHeaderCell}>Elections Participated</th>
              <th style={styles.tableHeaderCell}>Status</th>
              <th style={styles.tableHeaderCell}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {voters.map(voter => (
              <tr key={voter.id}>
                <td style={styles.tableCell}>{voter.voterID}</td>
                <td style={styles.tableCell}>{voter.name}</td>
                <td style={styles.tableCell}>{voter.email}</td>
                <td style={styles.tableCell}>{voter.department}</td>
                <td style={styles.tableCell}>{voter.electionsParticipated}</td>
                <td style={styles.tableCell}>
                  <span style={voter.status === 'active' ? styles.statusActive : styles.statusInactive}>
                    {voter.status.toUpperCase()}
                  </span>
                </td>
                <td style={styles.tableCell}>
                  <button 
                    style={{...styles.actionButton, ...styles.toggleButton}}
                    onClick={() => handleToggleVoterStatus(voter.id)}
                  >
                    {voter.status === 'active' ? 'Deactivate' : 'Activate'}
                  </button>
                  <button style={{...styles.actionButton, ...styles.viewButton}}>
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showVoterModal && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <h3 style={styles.modalHeader}>Add New Voter</h3>
            <div style={styles.formGroup}>
              <label style={styles.label}>Full Name</label>
              <input 
                style={styles.input}
                type="text"
                value={newVoter.name}
                onChange={(e) => setNewVoter({...newVoter, name: e.target.value})}
                placeholder="Enter voter name"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Email</label>
              <input 
                style={styles.input}
                type="email"
                value={newVoter.email}
                onChange={(e) => setNewVoter({...newVoter, email: e.target.value})}
                placeholder="Enter email address"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Voter ID</label>
              <input 
                style={styles.input}
                type="text"
                value={newVoter.voterID}
                onChange={(e) => setNewVoter({...newVoter, voterID: e.target.value})}
                placeholder="Enter voter ID"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Department</label>
              <input 
                style={styles.input}
                type="text"
                value={newVoter.department}
                onChange={(e) => setNewVoter({...newVoter, department: e.target.value})}
                placeholder="Enter department"
              />
            </div>
            <div style={styles.modalActions}>
              <button 
                style={styles.btnSecondary}
                onClick={() => setShowVoterModal(false)}
              >
                Cancel
              </button>
              <button 
                style={styles.btnPrimary}
                onClick={handleAddVoter}
              >
                Add Voter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderDashboard = () => (
    <div style={styles.contentContainer}>
      <div style={styles.contentHeader}>
        <h2>Admin Dashboard</h2>
        <div style={styles.breadcrumb}>
          <span style={styles.breadcrumbHome}>🏠 Home</span>
          <span>›</span>
          <span>Dashboard</span>
        </div>
      </div>
      
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem'}}>
        <div style={{backgroundColor: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderLeft: '4px solid #dc3545'}}>
          <h3 style={{color: '#dc3545', marginBottom: '0.5rem'}}>Pending Requests</h3>
          <div style={{fontSize: '2rem', fontWeight: 'bold', color: '#dc3545'}}>
            {electionRequests.filter(req => req.status === 'pending').length}
          </div>
          <p style={{color: '#6c757d', marginTop: '0.5rem'}}>Elections awaiting approval</p>
        </div>
        
        <div style={{backgroundColor: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderLeft: '4px solid #28a745'}}>
          <h3 style={{color: '#28a745', marginBottom: '0.5rem'}}>Active Elections</h3>
          <div style={{fontSize: '2rem', fontWeight: 'bold', color: '#28a745'}}>
            {activeElections.length}
          </div>
          <p style={{color: '#6c757d', marginTop: '0.5rem'}}>Currently running</p>
        </div>
        
        <div style={{backgroundColor: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderLeft: '4px solid #007bff'}}>
          <h3 style={{color: '#007bff', marginBottom: '0.5rem'}}>Total Organizers</h3>
          <div style={{fontSize: '2rem', fontWeight: 'bold', color: '#007bff'}}>
            {organizers.filter(org => org.status === 'active').length}
          </div>
          <p style={{color: '#6c757d', marginTop: '0.5rem'}}>Active organizers</p>
        </div>
        
        <div style={{backgroundColor: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderLeft: '4px solid #ffc107'}}>
          <h3 style={{color: '#ffc107', marginBottom: '0.5rem'}}>Total Voters</h3>
          <div style={{fontSize: '2rem', fontWeight: 'bold', color: '#ffc107'}}>
            {voters.filter(voter => voter.status === 'active').length}
          </div>
          <p style={{color: '#6c757d', marginTop: '0.5rem'}}>Registered voters</p>
        </div>
      </div>
      
      <div style={{backgroundColor: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
        <h3 style={{marginBottom: '1rem'}}>Recent Activity</h3>
        <div style={{display: 'flex', flexDirection: 'column', gap: '0.75rem'}}>
          <div style={{padding: '0.75rem', backgroundColor: '#f8f9fa', borderRadius: '4px', borderLeft: '3px solid #dc3545'}}>
            <strong>New Election Request:</strong> Student Council Elections 2025 by John Smith
          </div>
          <div style={{padding: '0.75rem', backgroundColor: '#f8f9fa', borderRadius: '4px', borderLeft: '3px solid #28a745'}}>
            <strong>Election Approved:</strong> Department Representative Election
          </div>
          <div style={{padding: '0.75rem', backgroundColor: '#f8f9fa', borderRadius: '4px', borderLeft: '3px solid #007bff'}}>
            <strong>New Organizer:</strong> Sarah Johnson joined Business Administration
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={styles.dashboardContainer}>
      {/* Header */}
      <header style={styles.headerBar}>
        <div style={styles.headerLeft}>
          <div style={styles.logo}>e-VotingSystem - Admin</div>
        </div>
        <div style={styles.headerRight}>
          <div 
            style={styles.profileContainer}
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
          >
            <div style={styles.userAvatar}>👤</div>
            <span>{displayname}</span>
            <span style={{fontSize: '0.8rem'}}>▼</span>
          </div>
          
          {showProfileDropdown && (
            <div style={styles.profileDropdown}>
              <div style={styles.dropdownItem}>
                <span>👤</span>
                <span>My Profile</span>
              </div>
              <div style={styles.dropdownItem}>
                <span>⚙️</span>
                <span>Settings</span>
              </div>
              <div 
                style={{...styles.dropdownItem, borderBottom: 'none', color: '#dc3545'}}
                onClick={onLogout}
              >
                <span>🚪</span>
                <span>Logout</span>
              </div>
            </div>
          )}
        </div>
      </header>

      <div style={styles.dashboardBody}>
        {/* Sidebar */}
        <aside style={styles.sidebar}>
          <div style={styles.userProfile}>
            <div style={styles.profileAvatar}>👤</div>
            <div style={styles.profileInfo}>
              <div style={styles.profileName}>{displayname}</div>
              <div style={styles.profileStatus}>● Online</div>
            </div>
          </div>

          <nav style={styles.sidebarNav}>
            <div style={styles.navSection}>
              <div style={styles.navSectionTitle}>ADMIN MANAGEMENT</div>
              {sidebarItems.adminManagement.map(item => (
                <button
                  key={item.id}
                  style={{
                    ...styles.navItem,
                    ...(activeSection === item.id ? styles.navItemActive : {})
                  }}
                  onClick={() => setActiveSection(item.id)}
                >
                  <span style={styles.navIcon}>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div style={styles.navSection}>
              <div style={styles.navSectionTitle}>USER MANAGEMENT</div>
              {sidebarItems.userManagement.map(item => (
                <button
                  key={item.id}
                  style={{
                    ...styles.navItem,
                    ...(activeSection === item.id ? styles.navItemActive : {})
                  }}
                  onClick={() => setActiveSection(item.id)}
                >
                  <span style={styles.navIcon}>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div style={styles.navSection}>
              <div style={styles.navSectionTitle}>RESULTS</div>
              {sidebarItems.results.map(item => (
                <button
                  key={item.id}
                  style={{
                    ...styles.navItem,
                    ...(activeSection === item.id ? styles.navItemActive : {})
                  }}
                  onClick={() => setActiveSection(item.id)}
                >
                  <span style={styles.navIcon}>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main style={styles.mainContent}>
          {activeSection === 'resultsdashboard' && renderDashboard()}
          {activeSection === 'electionrequests' && renderElectionRequests()}
          {activeSection === 'activeelections' && renderActiveElections()}
          {activeSection === 'archivedelections' && renderArchivedElections()}
          {activeSection === 'organizerlist' && renderOrganizers()}
          {activeSection === 'voterlist' && renderVoters()}
          {!['resultsdashboard', 'electionrequests', 'activeelections', 'archivedelections', 'organizerlist', 'voterlist'].includes(activeSection) && (
            <div style={styles.contentContainer}>
              <div style={styles.contentHeader}>
                <h2>Under Development</h2>
              </div>
              <div style={{backgroundColor: 'white', borderRadius: '8px', padding: '3rem', textAlign: 'center', color: '#6c757d', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
                <p>This section is under development.</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default VotingDashboard;