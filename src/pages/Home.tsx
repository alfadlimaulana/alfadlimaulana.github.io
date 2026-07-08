import Cta from "../components/Cta";
import Experiences from "../components/Experiences";
import Hero from "../components/Hero";
import SelectedProjects from "../components/SelectedProjects";
import Tools from "../components/Tools";

const Home = () => {
  return (
    <>
      <Hero />
      <SelectedProjects />
      <Tools />
      <Experiences />
      <Cta />
    </>
  );
};

export default Home;
