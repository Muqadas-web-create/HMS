import React from 'react'
import BreadCrumbEventNParty from '../components/BreadcrumbSection/BreadCrumbEventNParty'
import EventNPartyDetailpage from '../components/ServicesDetails/EventNPartyDetailpage'
import Footer from '../components/Footer/Footer'

function EventNParty() {
  return (
   <>
   <BreadCrumbEventNParty/>
   <EventNPartyDetailpage/>
   <Footer/>
   </>
  )
}

export default EventNParty