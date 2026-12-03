import  Home from "@/components/sections/home"
import {Footer} from "@/components/sections/footer"
import  AboutMe from "@/components/sections/about-me"
import  Skills from "@/components/sections/skills"
import ExperienceTimeline from "@/components/sections/experience-timeline"
import Myprojects from "@/components/sections/projects"
import ContactMe from "@/components/sections/contact-me"

export default function Page() {
  return (
    <>
      < Home />
      < AboutMe />
      < Skills />
      < ExperienceTimeline />
      < Myprojects />
      < ContactMe />
      < Footer />
    </>
  )
}
