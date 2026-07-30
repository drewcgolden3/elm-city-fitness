/* =========================================================================
   ELM CITY FITNESS — CONCEPT SITE CONFIG
   -------------------------------------------------------------------------
   Design concept prepared by The Switchboard Company.
   Every editable value lives here. The booking buttons currently open an
   in-page preview scheduler; going live means dropping in the real booking
   URL and nothing else on the site has to change.
   ========================================================================= */

window.SITE_CONFIG = {

  brand: {
    name: "Elm City Fitness",
    shortName: "ECF",
    tagline: "Home of the Average Joe",
  },

  contact: {
    venueName: "Elm City Fitness",
    address: "1125 Dixwell Avenue, Hamden, CT 06514",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Elm+City+Fitness+Hamden+CT",
    phone: "203-537-9282",
    phoneHref: "tel:+12035379282",
    email: "joe@elmcityfitness.com",
  },

  booking: {
    court: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.elm-city-fitness.example/schedule",
      title: "Book a Free Intro",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free class", "meta": "Try one on us"}, {"name": "Group class", "meta": "50 min \u00b7 all levels"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "joe@elmcityfitness.com",
        subject: "Book a Free Intro",
        body: "Hi Elm City Fitness,\n\nI'd like to book. Here are my details:\n\n- Name:\n- Adult or junior:\n- Level:\n- Preferred days & times:\n\nThank you!",
      },
    },

    foundations: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.elm-city-fitness.example/schedule",
      title: "Foundations",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free class", "meta": "Try one on us"}, {"name": "Group class", "meta": "50 min \u00b7 all levels"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "joe@elmcityfitness.com",
        subject: "Foundations",
        body: "Hi,\n\nI'd like to register for Foundations.\n\nThank you!",
      },
    },

    specialty: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.elm-city-fitness.example/schedule",
      title: "Specialty",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free class", "meta": "Try one on us"}, {"name": "Group class", "meta": "50 min \u00b7 all levels"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "joe@elmcityfitness.com",
        subject: "Specialty",
        body: "Hi,\n\nI'd like to register for Specialty.\n\nThank you!",
      },
    },

    sauna: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.elm-city-fitness.example/schedule",
      title: "The Sauna",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free class", "meta": "Try one on us"}, {"name": "Group class", "meta": "50 min \u00b7 all levels"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "joe@elmcityfitness.com",
        subject: "The Sauna",
        body: "Hi,\n\nI'd like to register for The Sauna.\n\nThank you!",
      },
    },

    secondary: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.elm-city-fitness.example/schedule",
      title: "Oldest in New Haven",
      subtitle: "Established 2009, and still coached by the same head coach who started it.",
      services: [{"name": "Free class", "meta": "Try one on us"}, {"name": "Group class", "meta": "50 min \u00b7 all levels"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "joe@elmcityfitness.com",
        subject: "Oldest in New Haven",
        body: "Hi Elm City Fitness,\n\nI'm interested in Oldest in New Haven.\n\nThank you!",
      },
    },
  },
};
