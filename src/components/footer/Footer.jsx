import { Link } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEarth,
  faEarthAfrica,
  faEarthAmericas,
  faX,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faInstagram,
  faTwitter,
  faXTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  return (
    <footer className="bg-[#3B2F4A] p-6">
      <div className="flex justify-between items-center border-b border-white py-3">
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

        <div className="flex gap-4 text-white text-xl">
          <FontAwesomeIcon icon={faFacebookF} />
          <FontAwesomeIcon icon={faXTwitter} />
          <FontAwesomeIcon icon={faInstagram} />
          <FontAwesomeIcon icon={faYoutube} />
        </div>
      </div>

      <div className="flex justify-between items-center">
        <p className="text-white">
          &lt; Developed By &gt; EraaSoft &lt;All Copy Rights Reserved @ 2024
        </p>
        <div className="flex items-center gap-3 pt-3">
          <FontAwesomeIcon icon={faEarthAmericas} className="text-white" />
          <select name="" id="" className="border px-2 py-1 outline-0 text-white rounded-lg">
            <option value="" className="text-black">
              En
            </option>
            <option value="" className="text-black">
              AR
            </option>
          </select>
        </div>
      </div>
    </footer>
  );
}
