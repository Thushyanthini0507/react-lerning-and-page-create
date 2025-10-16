function Footer() {
  return (
    <>
      <div style={style.container}>
        <h5>This is Footer Component</h5>
      </div>
    </>
  );
}
const style = {
  container: {
    backgroundColor: "#1d293d",
    height: "50px",
    color: "white",
    textAlign: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: "0",
    width: "100%",
  },
};

export default Footer;
