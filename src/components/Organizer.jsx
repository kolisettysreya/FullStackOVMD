import React, { useState } from 'react';

const Organizer = ({onLogout,userData}) => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const displayname = userData?.fullName || "Organizer User";

  
  // Election form states
  const [electionTitle, setElectionTitle] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [description, setDescription] = useState('');
  const [expectedVoters, setExpectedVoters] = useState('');
  const [electionType, setElectionType] = useState('General Election');
  const [additionalRequirements, setAdditionalRequirements] = useState('');

  // Voters management states
  const [voters, setVoters] = useState([
    { id: 1, name: 'John Doe', email: 'john@email.com', voterID: 'V001', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@email.com', voterID: 'V002', status: 'Active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@email.com', voterID: 'V003', status: 'Inactive' }
  ]);
  const [newVoter, setNewVoter] = useState({ name: '', email: '', voterID: '' });
  const [showAddVoter, setShowAddVoter] = useState(false);

  // Candidates management states
  const [candidates, setCandidates] = useState([
    { id: 1, name: 'Alice Wilson', position: 'President', party: 'Progressive Party', status: 'Approved' },
    { id: 2, name: 'David Brown', position: 'President', party: 'Unity Party', status: 'Approved' },
    { id: 3, name: 'Sarah Davis', position: 'Vice President', party: 'Progressive Party', status: 'Pending' }
  ]);
  const [newCandidate, setNewCandidate] = useState({ name: '', position: '', party: '' });
  const [showAddCandidate, setShowAddCandidate] = useState(false);

  // Sample results data
  const electionResults = [
    { position: 'President', candidates: [
      { name: 'Alice Wilson', votes: 45, percentage: 60 },
      { name: 'David Brown', votes: 30, percentage: 40 }
    ]},
    { position: 'Vice President', candidates: [
      { name: 'Sarah Davis', votes: 38, percentage: 55 },
      { name: 'Mike Johnson', votes: 31, percentage: 45 }
    ]}
  ];

  const handleSubmitRequest = () => {
    const requestData = {
      electionTitle,
      startDate,
      endDate,
      description,
      expectedVoters,
      electionType,
      additionalRequirements
    };
    console.log('Election request submitted:', requestData);
    alert('Election request submitted successfully!');
  };

  const handleAddVoter = () => {
    if (newVoter.name && newVoter.email && newVoter.voterID) {
      setVoters([...voters, { 
        id: voters.length + 1, 
        ...newVoter, 
        status: 'Active' 
      }]);
      setNewVoter({ name: '', email: '', voterID: '' });
      setShowAddVoter(false);
    }
  };

  const handleDeleteVoter = (id) => {
    if (window.confirm('Are you sure you want to delete this voter?')) {
      setVoters(voters.filter(voter => voter.id !== id));
    }
  };

  const handleAddCandidate = () => {
    if (newCandidate.name && newCandidate.position && newCandidate.party) {
      setCandidates([...candidates, { 
        id: candidates.length + 1, 
        ...newCandidate, 
        status: 'Pending' 
      }]);
      setNewCandidate({ name: '', position: '', party: '' });
      setShowAddCandidate(false);
    }
  };

  const handleDeleteCandidate = (id) => {
    if (window.confirm('Are you sure you want to delete this candidate?')) {
      setCandidates(candidates.filter(candidate => candidate.id !== id));
    }
  };
  
  const sidebarItems = {
    manage: [
      { id: 'voterslist', icon: '👥', label: 'Voters List' },
      { id: 'candidates', icon: '🗳️', label: 'Candidates' },
      { id: 'request-election', icon: '📝', label: 'Request Election' },
      { id: 'results', icon: '🏆', label: 'Results' }
    ]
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
      backgroundColor: '#4a90c2',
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
    menuToggle: {
      background: 'none',
      border: 'none',
      fontSize: '1.2rem',
      cursor: 'pointer'
    },
    headerRight: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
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
    navItemHover: {
      backgroundColor: '#34495e'
    },
    navItemActive: {
      backgroundColor: '#34495e',
      borderRight: '3px solid #3498db',
      color: 'white'
    },
    navIcon: {
      fontSize: '1rem'
    },
    navLabel: {
      fontSize: '0.875rem'
    },
    mainContent: {
      flex: 1,
      overflow: 'auto',
      backgroundColor: '#f8f9fa'
    },
    dashboardContent: {
      padding: '2rem',
      backgroundColor: '#f8f9fa',
      minHeight: '100%'
    },
    dashboardHeader: {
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
      borderCollapse: 'collapse',
      marginBottom: '1rem'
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
    statusApproved: {
      backgroundColor: '#d4edda',
      color: '#155724',
      padding: '0.25rem 0.5rem',
      borderRadius: '4px',
      fontSize: '0.875rem'
    },
    statusPending: {
      backgroundColor: '#fff3cd',
      color: '#856404',
      padding: '0.25rem 0.5rem',
      borderRadius: '4px',
      fontSize: '0.875rem'
    },
    actionButton: {
      padding: '0.25rem 0.5rem',
      margin: '0 0.25rem',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '0.8rem'
    },
    viewButton: {
      backgroundColor: '#007bff',
      color: 'white'
    },
    deleteButton: {
      backgroundColor: '#dc3545',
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
    textarea: {
      width: '100%',
      padding: '0.75rem',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '1rem',
      resize: 'vertical',
      boxSizing: 'border-box'
    },
    select: {
      width: '100%',
      padding: '0.75rem',
      border: '1px solid rgba(206, 204, 213, 1)',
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
    // Form styles for request election
    requestElectionForm: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr',
      gap: '2rem'
    },
    formCard: {
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '2rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    formRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '1rem'
    },
    formActions: {
      display: 'flex',
      gap: '1rem',
      marginTop: '2rem'
    },
    requestStatusCard: {
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '1.5rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      height: 'fit-content'
    },
    requestItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem',
      borderBottom: '1px solid #eee',
      marginBottom: '1rem'
    },
    requestTitle: {
      fontWeight: '500',
      marginBottom: '0.25rem'
    },
    requestDate: {
      fontSize: '0.875rem',
      color: '#6c757d'
    },
    requestStatusPending: {
      backgroundColor: '#ffc107',
      color: 'white',
      padding: '0.25rem 0.75rem',
      borderRadius: '12px',
      fontSize: '0.875rem'
    },
    requestStatusApproved: {
      backgroundColor: '#28a745',
      color: 'white',
      padding: '0.25rem 0.75rem',
      borderRadius: '12px',
      fontSize: '0.875rem'
    },
    // Results styles
    resultsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '2rem'
    },
    resultCard: {
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '2rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    resultPosition: {
      fontSize: '1.5rem',
      fontWeight: '600',
      marginBottom: '1.5rem',
      color: '#333',
      borderBottom: '2px solid #007bff',
      paddingBottom: '0.5rem'
    },
    candidateResult: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem',
      borderBottom: '1px solid #eee',
      marginBottom: '1rem'
    },
    candidateName: {
      fontSize: '1.1rem',
      fontWeight: '500'
    },
    candidateVotes: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem'
    },
    voteCount: {
      fontSize: '1.2rem',
      fontWeight: '600',
      color: '#007bff'
    },
    votePercentage: {
      fontSize: '1rem',
      color: '#6c757d',
      backgroundColor: '#f8f9fa',
      padding: '0.25rem 0.5rem',
      borderRadius: '4px'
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
    },
    profileContainer: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      cursor: 'pointer'
    },
    placeholderContent: {
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '3rem',
      textAlign: 'center',
      color: '#6c757d',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }
  };

  const renderVotersList = () => (
    <div style={styles.dashboardContent}>
      <div style={styles.dashboardHeader}>
        <h2>Voters List</h2>
        <div style={styles.breadcrumb}>
          <span style={styles.breadcrumbHome}>🏠 Home</span>
          <span>›</span>
          <span>Manage</span>
          <span>›</span>
          <span>Voters List</span>
        </div>
      </div>

      <div style={styles.tableContainer}>
        <div style={styles.tableHeader}>
          <h3>Registered Voters ({voters.length})</h3>
          <button 
            style={styles.addButton}
            onClick={() => setShowAddVoter(true)}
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
                <td style={styles.tableCell}>
                  <span style={voter.status === 'Active' ? styles.statusActive : styles.statusInactive}>
                    {voter.status}
                  </span>
                </td>
                <td style={styles.tableCell}>
                  <button style={{...styles.actionButton, ...styles.viewButton}}>
                    View
                  </button>
                  <button 
                    style={{...styles.actionButton, ...styles.deleteButton}}
                    onClick={() => handleDeleteVoter(voter.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddVoter && (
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
            <div style={styles.modalActions}>
              <button 
                style={styles.btnSecondary}
                onClick={() => setShowAddVoter(false)}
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

  const renderCandidates = () => (
    <div style={styles.dashboardContent}>
      <div style={styles.dashboardHeader}>
        <h2>Candidates</h2>
        <div style={styles.breadcrumb}>
          <span style={styles.breadcrumbHome}>🏠 Home</span>
          <span>›</span>
          <span>Manage</span>
          <span>›</span>
          <span>Candidates</span>
        </div>
      </div>

      <div style={styles.tableContainer}>
        <div style={styles.tableHeader}>
          <h3>Registered Candidates ({candidates.length})</h3>
          <button 
            style={styles.addButton}
            onClick={() => setShowAddCandidate(true)}
          >
            + Add Candidate
          </button>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeaderCell}>Name</th>
              <th style={styles.tableHeaderCell}>Position</th>
              <th style={styles.tableHeaderCell}>Party</th>
              <th style={styles.tableHeaderCell}>Status</th>
              <th style={styles.tableHeaderCell}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map(candidate => (
              <tr key={candidate.id}>
                <td style={styles.tableCell}>{candidate.name}</td>
                <td style={styles.tableCell}>{candidate.position}</td>
                <td style={styles.tableCell}>{candidate.party}</td>
                <td style={styles.tableCell}>
                  <span style={candidate.status === 'Approved' ? styles.statusApproved : styles.statusPending}>
                    {candidate.status}
                  </span>
                </td>
                <td style={styles.tableCell}>
                  <button style={{...styles.actionButton, ...styles.viewButton}}>
                    View
                  </button>
                  <button 
                    style={{...styles.actionButton, ...styles.deleteButton}}
                    onClick={() => handleDeleteCandidate(candidate.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddCandidate && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <h3 style={styles.modalHeader}>Add New Candidate</h3>
            <div style={styles.formGroup}>
              <label style={styles.label}>Full Name</label>
              <input 
                style={styles.input}
                type="text"
                value={newCandidate.name}
                onChange={(e) => setNewCandidate({...newCandidate, name: e.target.value})}
                placeholder="Enter candidate name"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Position</label>
              <input 
                style={styles.input}
                type="text"
                value={newCandidate.position}
                onChange={(e) => setNewCandidate({...newCandidate, position: e.target.value})}
                placeholder="Enter position (e.g., President)"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Party</label>
              <input 
                style={styles.input}
                type="text"
                value={newCandidate.party}
                onChange={(e) => setNewCandidate({...newCandidate, party: e.target.value})}
                placeholder="Enter party name"
              />
            </div>
            <div style={styles.modalActions}>
              <button 
                style={styles.btnSecondary}
                onClick={() => setShowAddCandidate(false)}
              >
                Cancel
              </button>
              <button 
                style={styles.btnPrimary}
                onClick={handleAddCandidate}
              >
                Add Candidate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderRequestElection = () => (
    <div style={styles.dashboardContent}>
      <div style={styles.dashboardHeader}>
        <h2>Request Election</h2>
        <div style={styles.breadcrumb}>
          <span style={styles.breadcrumbHome}>🏠 Home</span>
          <span>›</span>
          <span>Request Election</span>
        </div>
      </div>
      <div style={styles.requestElectionForm}>
        <div style={styles.formCard}>
          <h3>Submit New Election Request</h3>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Election Title *</label>
            <input 
              style={styles.input}
              type="text" 
              placeholder="Enter election title" 
              value={electionTitle}
              onChange={(e) => setElectionTitle(e.target.value)}
            />
          </div>
          
          <div style={styles.formRow}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Start Date *</label>
              <input 
                style={styles.input}
                type="date" 
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>End Date *</label>
              <input 
                style={styles.input}
                type="date" 
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Description</label>
            <textarea 
              style={styles.textarea}
              rows="4" 
              placeholder="Describe the purpose and details of this election..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>
          <div style={styles.formRow}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Expected Voters</label>
              <input 
                style={styles.input}
                type="number" 
                placeholder="Estimated number of voters"
                value={expectedVoters}
                onChange={(e) => setExpectedVoters(e.target.value)}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Election Type</label>
              <select 
                style={styles.select}
                value={electionType}
                onChange={(e) => setElectionType(e.target.value)}
              >
                <option>General Election</option>
                <option>Student Union</option>
                <option>Corporate Board</option>
                <option>Community Council</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Additional Requirements</label>
            <textarea 
              style={styles.textarea}
              rows="3" 
              placeholder="Any special requirements or notes for this election..."
              value={additionalRequirements}
              onChange={(e) => setAdditionalRequirements(e.target.value)}
            ></textarea>
          </div>
          <div style={styles.formActions}>
            <button style={styles.btnSecondary} type="button">Save as Draft</button>
            <button style={styles.btnPrimary} type="button" onClick={handleSubmitRequest}>Submit Request</button>
          </div>
        </div>
        <div style={styles.requestStatusCard}>
          <h3>Recent Requests</h3>
          <div style={styles.requestItem}>
            <div>
              <div style={styles.requestTitle}>Student Council Elections 2025</div>
              <div style={styles.requestDate}>Submitted: Jan 15, 2025</div>
            </div>
            <div style={styles.requestStatusPending}>Pending</div>
          </div>
          <div style={styles.requestItem}>
            <div>
              <div style={styles.requestTitle}>Board of Directors Vote</div>
              <div style={styles.requestDate}>Submitted: Jan 10, 2025</div>
            </div>
            <div style={styles.requestStatusApproved}>Approved</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderResults = () => (
    <div style={styles.dashboardContent}>
      <div style={styles.dashboardHeader}>
        <h2>Election Results</h2>
        <div style={styles.breadcrumb}>
          <span style={styles.breadcrumbHome}>🏠 Home</span>
          <span>›</span>
          <span>Results</span>
        </div>
      </div>

      <div style={styles.resultsContainer}>
        {electionResults.map((position, index) => (
          <div key={index} style={styles.resultCard}>
            <h3 style={styles.resultPosition}>{position.position}</h3>
            {position.candidates.map((candidate, idx) => (
              <div key={idx} style={styles.candidateResult}>
                <div>
                  <div style={styles.candidateName}>{candidate.name}</div>
                </div>
                <div style={styles.candidateVotes}>
                  <span style={styles.voteCount}>{candidate.votes} votes</span>
                  <span style={styles.votePercentage}>{candidate.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
  
  return (
    <div style={styles.dashboardContainer}>
      {/* Header */}
      <header style={styles.headerBar}>
        <div style={styles.headerLeft}>
          <div style={styles.logo}>e-VotingSystem</div>
          <button style={styles.menuToggle}>☰</button>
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
              <div 
                style={styles.dropdownItem}
                onClick={() => {
                  setShowProfileDropdown(false);
                  setActiveSection('profile');
                }}
              >
                <span>👤</span>
                <span>My Profile</span>
              </div>
              <div 
                style={styles.dropdownItem}
                onClick={() => {
                  setShowProfileDropdown(false);
                  setActiveSection('settings');
                }}
              >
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
              <div style={styles.navSectionTitle}>MANAGE</div>
              {sidebarItems.manage.map(item => (
                <button
                  key={item.id}
                  style={{
                    ...styles.navItem,
                    ...(activeSection === item.id ? styles.navItemActive : {})
                  }}
                  onClick={() => setActiveSection(item.id)}
                  onMouseEnter={(e) => {
                    if (activeSection !== item.id) {
                      e.target.style.backgroundColor = '#34495e';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeSection !== item.id) {
                      e.target.style.backgroundColor = '#2c3e50';
                    }
                  }}
                >
                  <span style={styles.navIcon}>{item.icon}</span>
                  <span style={styles.navLabel}>{item.label}</span>
                </button>
              ))}
            </div>
          </nav>
        </aside>
        {/* Main Content */}
        <main style={styles.mainContent}>
          {activeSection === 'voterslist' && renderVotersList()}
          {activeSection === 'candidates' && renderCandidates()}
          {activeSection === 'request-election' && renderRequestElection()}
          {activeSection === 'results' && renderResults()}
          {!['voterslist', 'candidates', 'request-election', 'results'].includes(activeSection) && (
            <div style={styles.dashboardContent}>
              <div style={styles.dashboardHeader}>
                <h2>{ 
                     sidebarItems.manage.find(item => item.id === activeSection)?.label || 'Dashboard'
                    }</h2>
                <div style={styles.breadcrumb}>
                  <span style={styles.breadcrumbHome}>🏠 Home</span>
                  <span>›</span>
                  <span>Manage</span>
                  <span>›</span>
                  <span>{sidebarItems.manage.find(item => item.id === activeSection)?.label || 'Dashboard'}</span>
                </div>
              </div>
              <div style={styles.placeholderContent}>
                <p>This section is under development.</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Organizer;