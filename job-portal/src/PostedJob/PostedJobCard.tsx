const PostedJobCard=(props:any)=>{

    return <div className="bg-indigo-900 rounded-xl p-3 cursor-pointer border-l-2 border-l-sky-400 ">
            
            <div className="text-sm font-semibold">{props.jobTitle}</div>
            <div className="text-xs font-medium text-sky-300">{props.location}</div>
            <div className="text-xs text-sky-300">{props.posted}</div>
          </div>
}
export default PostedJobCard;