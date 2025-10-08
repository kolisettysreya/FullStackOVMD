import React, { useState } from 'react';

const VoterDashboard = ({ onLogout,userData }) => {
  const [activeSection, setActiveSection] = useState('available-elections');
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [selectedElection, setSelectedElection] = useState(null);
  const [showVoteModal, setShowVoteModal] = useState(false);
  const [selectedCandidates, setSelectedCandidates] = useState({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [votingInProgress, setVotingInProgress] = useState(false);
  const displayname = userData?.fullName || "Voter User";

  const availableElections = [
    {
      id: 1,
      title: "Student Council Elections 2025",
      description: "Annual student council elections for academic year 2025-2026",
      startDate: "2025-03-01",
      endDate: "2025-03-05",
      status: "active",
      positions: [
        {
          id: 1,
          title: "President",
          candidates: [
            { id: 1, name: "John Smith", party: "Progressive Students", image: "👨‍🎓" },
            { id: 2, name: "Sarah Johnson", party: "Unity Party", image: "👩‍🎓" }
          ]
        },
        {
          id: 2,
          title: "Vice President",
          candidates: [
            { id: 3, name: "Mike Chen", party: "Progressive Students", image: "👨‍💼" },
            { id: 4, name: "Emily Davis", party: "Unity Party", image: "👩‍💼" }
          ]
        }
      ]
    },
    {
      id: 2,
      title: "Class Representative Election",
      description: "Select your class representative for semester coordination",
      startDate: "2025-02-15",
      endDate: "2025-02-20",
      status: "upcoming",
      positions: [
        {
          id: 3,
          title: "Class Representative",
          candidates: [
            { id: 5, name: "Alex Wilson", party: "Independent", image: "👨‍🏫" },
            { id: 6, name: "Lisa Brown", party: "Student Voice", image: "👩‍🏫" },
            { id: 7, name: "David Lee", party: "Independent", image: "👨‍🎓" }
          ]
        }
      ]
    }
  ];

  // Sample completed elections for results
  const completedElections = [
    {
      id: 3,
      title: "Annual Sports Committee Election 2024",
      endDate: "2024-12-15",
      results: [
        {
          position: "Sports Captain",
          winner: "Tom Rodriguez",
          votes: 245,
          totalVotes: 450,
          candidates: [
            { name: "Tom Rodriguez", votes: 245, percentage: 54.4 },
            { name: "Jake Miller", votes: 125, percentage: 27.8 },
            { name: "Ryan Adams", votes: 80, percentage: 17.8 }
          ]
        }
      ]
    }
  ];

  // Sample voting history
  const votingHistory = [
    {
      id: 3,
      title: "Annual Sports Committee Election 2024",
      dateVoted: "2024-12-14",
      status: "completed",
      participatedPositions: ["Sports Captain"]
    },
    {
      id: 4,
      title: "Library Committee Election 2024",
      dateVoted: "2024-11-20",
      status: "completed",
      participatedPositions: ["Library Representative"]
    }
  ];

  const sidebarItems = [
    { id: 'available-elections', icon: '🗳', label: 'Available Elections' },
    { id: 'results', icon: '📊', label: 'Results' },
    { id: 'history', icon: '📜', label: 'History' }
  ];

  const handleCastVote = (election) => {
    setSelectedElection(election);
    setSelectedCandidates({});
    setShowVoteModal(true);
  };

  const handleCandidateSelection = (positionId, candidateId) => {
    setSelectedCandidates(prev => ({
      ...prev,
      [positionId]: candidateId
    }));
  };

  const handleSubmitVote = () => {
    setVotingInProgress(true);
    
    // Simulate voting process
    setTimeout(() => {
      setVotingInProgress(false);
      setShowVoteModal(false);
      setShowSuccessModal(true);
      
      // Auto-close success modal after 3 seconds
      setTimeout(() => {
        setShowSuccessModal(false);
        setActiveSection('history');
      }, 3000);
    }, 2000);
  };

  const styles = {
    dashboardContainer: {
      height: '100vh',
      width: '100vw',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      backgroundColor: '#f8f9fa'
    },
    headerBar: {
      backgroundColor: '#28a745',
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
      overflow: 'hidden'
    },
    sidebar: {
      width: '250px',
      backgroundColor: '#2c3e50',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '2px 0 4px rgba(0,0,0,0.1)'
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
    navItem: {
        width: '100%',
        padding: '0.75rem 1.5rem',
        border: 'none',
        background: 'none',   // ⬅ no default button background
        textAlign: 'left',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        cursor: 'pointer',
        transition: 'background-color 0.2s, color 0.2s',
        fontSize: '0.875rem',
        color: 'white',
        outline: 'none',      // ⬅ remove focus outline
    },
    navItemActive: {
        backgroundColor: '#1a252f',   // ⬅ darker shade instead of white
        borderRight: '3px solid #28a745',
        fontWeight: '600'             // optional: bold active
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
    electionCard: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '1.5rem',
      marginBottom: '1.5rem',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      border: '1px solid #e9ecef'
    },
    electionHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '1rem'
    },
    electionTitle: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '0.5rem'
    },
    electionDescription: {
      color: '#666',
      marginBottom: '1rem'
    },
    electionMeta: {
      display: 'flex',
      gap: '1rem',
      marginBottom: '1rem',
      fontSize: '0.875rem',
      color: '#666'
    },
    statusBadge: {
      padding: '0.25rem 0.75rem',
      borderRadius: '20px',
      fontSize: '0.875rem',
      fontWeight: '500'
    },
    statusActive: {
      backgroundColor: '#d4edda',
      color: '#155724'
    },
    statusUpcoming: {
      backgroundColor: '#fff3cd',
      color: '#856404'
    },
    statusCompleted: {
      backgroundColor: '#d1ecf1',
      color: '#0c5460'
    },
    castVoteBtn: {
      backgroundColor: '#28a745',
      color: 'white',
      border: 'none',
      padding: '0.5rem 1rem',
      borderRadius: '6px',
      cursor: 'pointer',
      fontWeight: '500'
    },
    viewResultsBtn: {
      backgroundColor: '#007bff',
      color: 'white',
      border: 'none',
      padding: '0.5rem 1rem',
      borderRadius: '6px',
      cursor: 'pointer',
      fontWeight: '500'
    },
    disabledBtn: {
      backgroundColor: '#6c757d',
      cursor: 'not-allowed'
    },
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
      borderRadius: '12px',
      padding: '2rem',
      maxWidth: '600px',
      width: '90%',
      maxHeight: '80vh',
      overflow: 'auto'
    },
    modalHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '1.5rem'
    },
    closeBtn: {
      background: 'none',
      border: 'none',
      fontSize: '1.5rem',
      cursor: 'pointer',
      color: '#999'
    },
    positionCard: {
      border: '1px solid #e9ecef',
      borderRadius: '8px',
      padding: '1.5rem',
      marginBottom: '1.5rem'
    },
    positionTitle: {
      fontSize: '1.1rem',
      fontWeight: 'bold',
      marginBottom: '1rem',
      color: '#333'
    },
    candidateOption: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '0.75rem',
      border: '2px solid #e9ecef',
      borderRadius: '8px',
      marginBottom: '0.75rem',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    candidateSelected: {
      borderColor: '#28a745',
      backgroundColor: '#f8fff9'
    },
    candidateAvatar: {
      fontSize: '2rem',
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      backgroundColor: '#f8f9fa',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    candidateInfo: {
      flex: 1
    },
    candidateName: {
      fontWeight: '500',
      marginBottom: '0.25rem'
    },
    candidateParty: {
      fontSize: '0.875rem',
      color: '#666'
    },
    radioButton: {
      width: '20px',
      height: '20px'
    },
    submitVoteBtn: {
      width: '100%',
      padding: '0.75rem',
      backgroundColor: '#28a745',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '1rem',
      fontWeight: '500',
      cursor: 'pointer',
      marginTop: '1rem'
    },
    loadingBtn: {
      backgroundColor: '#6c757d',
      cursor: 'not-allowed'
    },
    successModal: {
      textAlign: 'center'
    },
    successIcon: {
      fontSize: '4rem',
      color: '#28a745',
      marginBottom: '1rem'
    },
    successTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#28a745',
      marginBottom: '0.5rem'
    },
    successMessage: {
      color: '#666',
      marginBottom: '1rem'
    },
    resultCard: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '1.5rem',
      marginBottom: '1.5rem',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    },
    resultHeader: {
      marginBottom: '1.5rem'
    },
    positionResult: {
      marginBottom: '2rem'
    },
    positionResultTitle: {
      fontSize: '1.1rem',
      fontWeight: 'bold',
      marginBottom: '1rem',
      color: '#333'
    },
    winnerCard: {
      backgroundColor: '#f8fff9',
      border: '2px solid #28a745',
      borderRadius: '8px',
      padding: '1rem',
      marginBottom: '1rem'
    },
    winnerBadge: {
      backgroundColor: '#28a745',
      color: 'white',
      padding: '0.25rem 0.5rem',
      borderRadius: '4px',
      fontSize: '0.75rem',
      fontWeight: 'bold',
      marginBottom: '0.5rem',
      display: 'inline-block'
    },
    candidateResultBar: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      marginBottom: '0.75rem'
    },
    candidateResultName: {
      minWidth: '120px',
      fontSize: '0.875rem',
      fontWeight: '500'
    },
    voteBar: {
      flex: 1,
      height: '24px',
      backgroundColor: '#e9ecef',
      borderRadius: '12px',
      overflow: 'hidden'
    },
    voteFill: {
      height: '100%',
      backgroundColor: '#28a745',
      transition: 'width 0.3s ease'
    },
    voteCount: {
      minWidth: '60px',
      textAlign: 'right',
      fontSize: '0.875rem',
      fontWeight: 'bold'
    },
    historyCard: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '1.5rem',
      marginBottom: '1rem',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    },
    historyHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '0.5rem'
    },
    historyTitle: {
      fontSize: '1.1rem',
      fontWeight: 'bold',
      color: '#333'
    },
    historyDate: {
      fontSize: '0.875rem',
      color: '#666'
    },
    historyMeta: {
      fontSize: '0.875rem',
      color: '#666',
      marginTop: '0.5rem'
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

  const renderAvailableElections = () => (
    <div style={styles.contentContainer}>
      <div style={styles.contentHeader}>
        <h2>Available Elections</h2>
        <div style={styles.breadcrumb}>
          <span>🏠 Home</span>
          <span>›</span>
          <span>Available Elections</span>
        </div>
      </div>

      {availableElections.map(election => (
        <div key={election.id} style={styles.electionCard}>
          <div style={styles.electionHeader}>
            <div>
              <h3 style={styles.electionTitle}>{election.title}</h3>
              <p style={styles.electionDescription}>{election.description}</p>
            </div>
            <span style={{
              ...styles.statusBadge,
              ...(election.status === 'active' ? styles.statusActive : styles.statusUpcoming)
            }}>
              {election.status === 'active' ? '🟢 Active' : '🟡 Upcoming'}
            </span>
          </div>

          <div style={styles.electionMeta}>
            <span>📅 {election.startDate} to {election.endDate}</span>
            <span>📊 {election.positions.length} positions</span>
          </div>

          <button
            style={{
              ...styles.castVoteBtn,
              ...(election.status !== 'active' ? styles.disabledBtn : {})
            }}
            disabled={election.status !== 'active'}
            onClick={() => handleCastVote(election)}
          >
            {election.status === 'active' ? '🗳 Cast Vote' : '⏳ Not Available'}
          </button>
        </div>
      ))}
    </div>
  );

  const renderResults = () => (
    <div style={styles.contentContainer}>
      <div style={styles.contentHeader}>
        <h2>Election Results</h2>
        <div style={styles.breadcrumb}>
          <span>🏠 Home</span>
          <span>›</span>
          <span>Results</span>
        </div>
      </div>

      {completedElections.map(election => (
        <div key={election.id} style={styles.resultCard}>
          <div style={styles.resultHeader}>
            <h3 style={styles.electionTitle}>{election.title}</h3>
            <p style={styles.electionDescription}>Completed on {election.endDate}</p>
          </div>

          {election.results.map((result, index) => (
            <div key={index} style={styles.positionResult}>
              <h4 style={styles.positionResultTitle}>{result.position}</h4>
              
              <div style={styles.winnerCard}>
                <span style={styles.winnerBadge}>WINNER</span>
                <div style={styles.candidateName}>{result.winner}</div>
                <div style={styles.electionDescription}>
                  {result.votes} votes ({((result.votes / result.totalVotes) * 100).toFixed(1)}%)
                </div>
              </div>

              <div>
                {result.candidates.map((candidate, idx) => (
                  <div key={idx} style={styles.candidateResultBar}>
                    <div style={styles.candidateResultName}>{candidate.name}</div>
                    <div style={styles.voteBar}>
                      <div 
                        style={{
                          ...styles.voteFill,
                          width: `${candidate.percentage}%`
                        }}
                      ></div>
                    </div>
                    <div style={styles.voteCount}>
                      {candidate.votes} ({candidate.percentage}%)
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );

  const renderHistory = () => (
    <div style={styles.contentContainer}>
      <div style={styles.contentHeader}>
        <h2>Voting History</h2>
        <div style={styles.breadcrumb}>
          <span>🏠 Home</span>
          <span>›</span>
          <span>History</span>
        </div>
      </div>

      {votingHistory.map(election => (
        <div key={election.id} style={styles.historyCard}>
          <div style={styles.historyHeader}>
            <h3 style={styles.historyTitle}>{election.title}</h3>
            <span style={{...styles.statusBadge, ...styles.statusCompleted}}>
              ✅ Voted
            </span>
          </div>
          <div style={styles.historyMeta}>
            <span>📅 Voted on: {election.dateVoted}</span>
          </div>
          <div style={styles.historyMeta}>
            <span>📊 Participated in: {election.participatedPositions.join(', ')}</span>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div style={styles.dashboardContainer}>
      {/* Header */}
      <header style={styles.headerBar}>
        <div style={styles.headerLeft}>
          <div style={styles.logo}>e-VotingSystem - Voter</div>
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
                <span>⚙</span>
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
            {sidebarItems.map(item => (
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
          </nav>
        </aside>

        {/* Main Content */}
        <main style={styles.mainContent}>
          {activeSection === 'available-elections' && renderAvailableElections()}
          {activeSection === 'results' && renderResults()}
          {activeSection === 'history' && renderHistory()}
        </main>
      </div>

      {/* Vote Modal */}
      {showVoteModal && selectedElection && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <div style={styles.modalHeader}>
              <h2>Cast Your Vote</h2>
              <button 
                style={styles.closeBtn} 
                onClick={() => setShowVoteModal(false)}
              >
                ×
              </button>
            </div>

            <h3 style={styles.electionTitle}>{selectedElection.title}</h3>
            
            {selectedElection.positions.map(position => (
              <div key={position.id} style={styles.positionCard}>
                <h4 style={styles.positionTitle}>{position.title}</h4>
                
                {position.candidates.map(candidate => (
                  <div
                    key={candidate.id}
                    style={{
                      ...styles.candidateOption,
                      ...(selectedCandidates[position.id] === candidate.id ? styles.candidateSelected : {})
                    }}
                    onClick={() => handleCandidateSelection(position.id, candidate.id)}
                  >
                    <div style={styles.candidateAvatar}>{candidate.image}</div>
                    <div style={styles.candidateInfo}>
                      <div style={styles.candidateName}>{candidate.name}</div>
                      <div style={styles.candidateParty}>{candidate.party}</div>
                    </div>
                    <input
                      type="radio"
                      name={`position_${position.id}`}
                      style={styles.radioButton}
                      checked={selectedCandidates[position.id] === candidate.id}
                      onChange={() => {}}
                    />
                  </div>
                ))}
              </div>
            ))}

            <button
              style={{
                ...styles.submitVoteBtn,
                ...(votingInProgress ? styles.loadingBtn : {})
              }}
              onClick={handleSubmitVote}
              disabled={votingInProgress || Object.keys(selectedCandidates).length === 0}
            >
              {votingInProgress ? '🔄 Submitting Vote...' : '✅ Submit Vote'}
            </button>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div style={styles.modal}>
          <div style={{...styles.modalContent, ...styles.successModal}}>
            <div style={styles.successIcon}>✅</div>
            <h2 style={styles.successTitle}>Vote Cast Successfully!</h2>
            <p style={styles.successMessage}>
              Thank you for participating in the election. Your vote has been recorded securely.
            </p>
            <p style={styles.successMessage}>
              <small>Redirecting to history...</small>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoterDashboard;