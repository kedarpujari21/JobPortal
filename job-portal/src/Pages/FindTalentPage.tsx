import { Divider } from "@mantine/core";
import SearchBar from "../FindTalent/SearchBar";
import Talents from "../FindTalent/Talents";


const FindTalentPage=()=>{

    return <div className="min-h-[100vh] bg-indigo-950 font-['poppins']"> 
        <Divider size="sm" orientation="horizontal" mx="md" />
             <SearchBar/>
        <Talents/>
        </div>
}
export default FindTalentPage;