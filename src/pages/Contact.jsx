import React from 'react'
import BreadCrumbContact from '../components/BreadcrumbSection/BreadCrumbContact'
import ContactInfoSection from '../components/ContactInfoSection/ContactInfoSection'
import ContactMap from '../components/ContactMap/ContactMap'
import SendMailContact from '../components/SendMailContact/SendMailContact'
import Footer from '../components/Footer/Footer'

function Contact() {
  return (
    <>
    <BreadCrumbContact/>
    <ContactInfoSection/>
    <ContactMap/>
    <SendMailContact/>
    <Footer/>
    </>
  )
}

export default Contact