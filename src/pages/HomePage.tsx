
import { Helmet } from 'react-helmet-async'

import PageLayout from '../components/layout/PageLayout'

import Hero from '../components/home/Hero'
import Introduction from '../components/home/Introduction'
import WhyChooseUs from '../components/home/WhyChooseUs'
import ProgrammesPreview from '../components/home/ProgrammesPreview'
import PrincipalMessage from '../components/home/PrincipalMessage'
import StudentLifePreview from '../components/home/StudentLifePreview'
import AdmissionsCTA from '../components/home/AdmissionsCTA'
import NewsPreview from '../components/home/NewsPreview'
import Testimonials from '../components/home/Testimonials'

function HomePage() {
  return (
    <>
      <Helmet>
        <title>Summerfield College | Education, Skills & Opportunity</title>

        <meta
          name="description"
          content="Discover Summerfield College. Explore ICT, computer hardware, networking, software engineering, business administration and professional development programmes."
        />

        <meta
          property="og:title"
          content="Summerfield College"
        />

        <meta
          property="og:description"
          content="Education. Skills. Opportunity."
        />

        <meta
          property="og:type"
          content="website"
        />
      </Helmet>

      <PageLayout>
        <Hero />
        <Introduction />
        <WhyChooseUs />
        <ProgrammesPreview />
        <PrincipalMessage />
        <StudentLifePreview />
        <Testimonials />
        <AdmissionsCTA />
        <NewsPreview />
      </PageLayout>
    </>
  )
}

export default HomePage
