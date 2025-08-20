const TalentCertificationCard=(props:any)=>{
return <div className="flex items-center justify-between">
                    <div className="flex gap-3 items-center">
                        <div className="p-2 bg-indigo-800 rounded-md">
                            <img className="h-10" src={`/Icons/${props.issuer}.png`} alt=""/>
                        </div>
                        <div className="font-semibold">
                            <div className="text-sky-100">{props.name}</div>
                            <div className="txt-sm text-sky-100">{props.issuer}</div>
                        </div>
                   </div>
                    <div className="flex flex-col items-end text-sm text-sky-100">
                       <div>{props.issueDate}</div>
                       <div>ID: {props.certificateId}</div>
                    </div>
         </div>
          
}
export default TalentCertificationCard;