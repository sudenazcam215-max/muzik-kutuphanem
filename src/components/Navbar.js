function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.title}>Müzik Kütüphanem</h2>
    </nav>
  );
}

const styles = {
  nav: {
    background: "#4c6ef5",
    padding: "15px",
    color: "white",
    textAlign: "center",
  },
  title: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "600",
  },
};

export default Navbar;
