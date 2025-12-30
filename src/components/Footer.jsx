import { SiGmail } from "react-icons/si";
import { VscGithub } from "react-icons/vsc";

import {
  FaLinkedinIn
} from "react-icons/fa6";
function Footer() {
  const handleLinkClick = (url) => {
    window.open(url, "_blank");
  };
  return (
    <>
      <hr />
      <footer className="py-12 bg-gradient-to-r from-slate-700 to-slate-500">
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
          <div className=" flex flex-col items-center justify-center">
            <div className="flex space-x-4 text-green-400">
              <SiGmail size={30} className=" cursor-pointer  hover:text-red-400" onClick={() => handleLinkClick("mailto:ajeetmuz00@gmail.com")} />
              <FaLinkedinIn size={30} className=" cursor-pointer  hover:text-red-400" onClick={() => handleLinkClick("https://linkedin.com/in/ajeet9570")}/>
              <VscGithub size={30} className=" cursor-pointer  hover:text-red-400" onClick={() => handleLinkClick("https://github.com/ajeet-kumar9570")}/>

            </div>
            <div className="mt-8 border-t border-gray-700 pt-8 flex flex-col items-center">
              <p className="text-m">
                &copy; 2024 Ajeet. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
