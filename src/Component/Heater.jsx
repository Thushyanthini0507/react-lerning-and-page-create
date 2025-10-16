import { Link } from "react-router-dom";

function Header(){
    return (
      <>
        <div style={style.container}>
          <h5>
            <Link to="/">This is Header Component</Link>
          </h5>
        </div>
      </>
    );
}
const style = {
  container: {
    backgroundColor: "#1d293d",
    height: "50px",
    marginBottom: "28px",
    color: "white",
    textAlign: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
};

export default Header