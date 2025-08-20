import { Bookmark, ExternalLink } from "tabler-icons-react";

const CompanyCard=(props:any)=>{

    return<div className=""> 
                <div className="flex items-center justify-between items-center">
                    <div className="flex gap-3 items-center">
                        <div className="p-2 bg-indigo-800 rounded-md">
                            <img className="h-10" src={`/Icons/${props.name}.png`} alt=""/>
                        </div>
                       <div className="font-semibold">
                          <div>{props.name}</div>
                           <div className="txt-xs text-sky-100">{props.employees} Employees</div>
                       </div>
                   </div>
                   <ExternalLink className="cursor-pointer text-sky-50"/>
               </div>
    </div>
}
export default CompanyCard;