import { Divider } from "@mantine/core";
import PostJob from "../PostJob/PostJob";

const PostJobPage=()=>{
return <div className="min-h-[100vh] bg-indigo-950 font-['poppins']"> 
        <Divider size="sm" orientation="horizontal" mx="md" />
        <PostJob/>
    </div>
}
export default PostJobPage;