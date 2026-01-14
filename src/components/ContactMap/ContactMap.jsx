import React from 'react'

function ContactMap() {
  return (
    <div>
    <section className="w-full h-auto">
      <iframe
        title="Google Map"
        src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=-37.816600010369356,%20144.67765553658612+(My%20Business%20Name)&amp;t=&amp;z=10&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
        width="100%"
        height="500"
        frameBorder="0"
        scrolling="no"
        marginHeight="0"
        marginWidth="0"
        className="w-full h-[500px]"
      ></iframe>
    </section>
  </div>
  )
}

export default ContactMap