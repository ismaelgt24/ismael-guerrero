import { Button } from "@/components/ui/button"
import  Home from "@/components/sections/home"
import {Footer} from "@/components/sections/footer"
import  AboutMe from "@/components/sections/about-me"
import ExperienceTimeline from "@/components/sections/experience-timeline"

export default function Page() {
  return (
    <>
      < Home />
      < AboutMe />
      < ExperienceTimeline />
      < Footer />
    </>
  )
}
