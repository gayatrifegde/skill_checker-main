import SuccessStories from "./SuccessStories";
import Tips from "./Tips";
import FindJobs from "./FindJobs";
import HeroSection from "./HeroSection";
import HiringPartner from "./HiringPartner";
import Advice from "./Advice";
import Growth from "./Growth";
import Discover from "./Discover"
import Communication from "./Communication"
import BuildCareer from "./BuildCareer";


const Home = () => {
  return <>
    <HeroSection />
    <HiringPartner />
    <Growth />
    <BuildCareer />
    <Discover />
    <Communication/>
    <FindJobs />
    <SuccessStories/>
    <Advice />  
    <Tips />
  </>;
};

export default Home;

