function Footer() {
  return (
    <footer style={styles.footer}>
      © 2025 – Sudenaz Çam & Cafer Ergin tarafından hazırlanmıştır.
    </footer>
  );
}

const styles = {
  footer: {
    marginTop: "30px",
    padding: "20px",
    background: "linear-gradient(90deg, #74c0fc, #4c6ef5)",
    textAlign: "center",
    borderRadius: "10px",
    fontSize: "14px",
    color: "white",
    boxShadow: "0 -2px 8px rgba(0,0,0,0.1)",
    fontWeight: 500,
  },
};

export default Footer;
