
const TalentExperienceCard=(props:any)=>{

    return <div className="mx-3 mt-2">
              <div className="flex items-center justify-between">
                    <div className="flex gap-3 items-center">
                        <div className="p-2 bg-indigo-800 rounded-md">
                            <img className="h-10" src={`/Icons/${props.company}.png`} alt=""/>
                        </div>
                        <div className="font-semibold">
                            <div>{props.title}</div>
                            <div className="txt-xs text-sky-100">{props.company} &#x2022;{props.location}</div>
                        </div>
                   </div>
                    <div className="text-sm text-sky-100">
                        {props.startDate} - {props.endDate} 
                    </div>
             </div>
             <div className="text-sm text-sky-100 text-justify mt-2">
                {props.description}
             </div>
    </div>
}
export default TalentExperienceCard;