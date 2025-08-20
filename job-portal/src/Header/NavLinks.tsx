import { Link, useLocation } from "react-router-dom";

const NavLinks=()=>{
    const links = [
    { name: "Find Jobs", url: "/find-jobs" },
    { name: "Find Talent", url: "/find-talent" },
    { name: "Post Job", url: "/post-job" },
    { name: "Posted Job", url: "/posted-job" },
  ];
  const location = useLocation();
 return( 
       <div className="flex text-indigo-200  h-full items-center gap-7 text-1xl">
           {links.map((link, index) => (
             <div key={index}
              className={`border-t-[3px] h-full flex items-center transition-colors duration-200 ${
              location.pathname === link.url
              ? "border-sky-300 text-sky-300"
              : "border-transparent"
          }`}> 
               <Link key={index} to={link.url}>
                 {link.name}
               </Link>
              </div>
      ))}
    </div>
 )
}
export default NavLinks;