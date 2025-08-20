import { Divider} from "@mantine/core";
import PostedJob from "../PostedJob/PostedJob";
import PostedJobDesc from "../PostedJob/PostedJobDesc";

const PostedJobPage=()=>{

    return <div className="min-h-[100vh] bg-indigo-950 font-['poppins']"> 
        <Divider size="sm" orientation="horizontal" mx="md" />
        <div className="flex gap-8 mt-5">
             <PostedJob/>
             <PostedJobDesc/>
        </div>

    </div>
}
export default PostedJobPage;