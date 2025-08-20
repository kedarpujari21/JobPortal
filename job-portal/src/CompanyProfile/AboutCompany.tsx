import { companyData } from "../Company";

const AboutCompany=()=>{

    const company:{[key:string]:any}=companyData;  // key value pait where key is string like name in companyData.
    return <div className="flex flex-col gap-4"> 
        {
            Object.keys(company).map((key,index)=> key !='Name' && <div key={index} className="mx-4">
                <div className="text-xl mb-2 font-semibold">{key}</div>
                {key !='Website' && <div className="text-sm text-sky-100 text-justify">{key !='Specialties'?company[key]:company[key].map((item:string,index:number)=><span key={index}> ● {item} &nbsp;</span>)}</div>}
                {key =='Website' && <a href={company[key]} target="_blank" className="text-sm text-sky-300 text-justify">{company[key]}</a>} 
            </div>)
        }
    </div>
}
export default AboutCompany;