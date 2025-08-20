import { BrandFacebook, BrandInstagram, BrandWhatsapp, Briefcase } from "tabler-icons-react";
import { footerLinks } from "../Data";

const Footer=()=>{
return <div className="pt-20 pb-5 flex gap-2 justify-evenly  bg-indigo-950 font-['poppins']">
       <div className="w-1/4 flex flex-col gap-4">
         <div className="flex gap-2 items-center  text-sky-400">
               <Briefcase className="h-7 w-7"/>
               <div className="text-2xl font-semibold">
                JobNest
               </div>    
         </div>

         <div className="text-sm text-indigo-200 font-semibold">
            Connecting talent with opportunity. Find your dream job or hire top talent with ease.
         </div>

         <div className="flex gap-2 text-indigo-500 [&>div]:bg-indigo-300 [&>div]:p-2 [&>div]:rounded-full cursor-pointer hover:[&>div]:bg-indigo-100">
            <div><BrandFacebook/></div>
            <div><BrandInstagram/></div>
            <div><BrandWhatsapp/></div>
         </div>
       </div>

       {
        footerLinks.map((item,index)=><div key={index}>
                 <div className="text-sky-100 text-lg font-semibold">{item.title}</div>
                 {
                       item.links.map((link,index)=><div key={index} className="text-indigo-300 text-sm cursor-pointer hover:translate-x-2 transition duration-500 ease-in-out">{link}</div>)
                 }
        </div>)
       }
</div>
}
export default Footer;