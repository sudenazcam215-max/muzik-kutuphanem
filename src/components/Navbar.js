function Navbar({ songs, favorites }) {
  return (
    <nav style={styles.nav}>
      <div style={styles.left}>🎵</div>
      <h1 style={styles.title}>Müzik Kütüphanem</h1>
      <div style={styles.right}>
        <span>{songs} şarkı</span>
        <span style={{marginLeft: '15px'}}>{favorites} favori</span>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'linear-gradient(90deg, #4c6ef5, #74c0fc)',
    padding: '15px 30px',
    color: 'white',
    borderRadius: '0 0 10px 10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  },
  left: {
    fontSize: '24px',
  },
  title: {
    margin: 0,
    fontSize: '26px',
    fontWeight: '700',
    textAlign: 'center',
    flexGrow: 1,
  },
  right: {
    fontSize: '16px',
  },
};

export default Navbar;