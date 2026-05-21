import { Link } from "react-router";

export default function Navbar() {
  return (
    <header className="px-8 py-4 bg-[#FFFFFF33] fixed w-full">
      <div className="flex justify-between items-center">
        <div className="flex gap-6 items-center ">
          <div className="logo flex items-center gap-1  border-white border-r pe-5">
            <img src="./images/logo.png" alt="Logo" />
            <h2 className="text-white">Bookshop</h2>
          </div>
          <nav>
            <ul className="flex gap-3">
              <li>
                <Link to={"/"} className="text-white text-[18px] font-semibold">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to={"/shop"}
                  className="text-white text-[18px] font-semibold"
                >
                  Books
                </Link>
              </li>
              <li>
                <Link
                  to={"/about"}
                  className="text-white text-[18px] font-semibold"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex gap-2">
          <Link
            to={"/register"}
            className="text-[#D9176C] bg-white border border-[#D9176C] py-3 px-4 rounded-lg"
          >
            Sign Up
          </Link>
          <Link
            to={"/login"}
            className="text-white bg-[#D9176C] border border-[#D9176C] py-3 px-4 rounded-lg"
          >
            Sign In
          </Link>
        </div>
      </div>
    </header>
  );
}


// p px right & left -- py top && bottom   -- ps start --  pe padding end 
