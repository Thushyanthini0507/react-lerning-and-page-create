import { Link } from "react-router-dom";
import Homepage from "../Component/HomeCard";

function Home() {
  return (
    <>
      <Homepage />
      {/* <br /> */}
{/* 
      <div className="flex max-w-sm gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
        <div>
          <div className="text-xl font-medium text-black dark:text-white">
            <Link to={"/contact"}>Contact</Link>
          </div>
          <p className="text-gray-500 dark:text-gray-400">
            This is Contact ragring oru company{" "}
          </p>
        </div>
      </div> */}
    </>
  );
}

export default Home;
