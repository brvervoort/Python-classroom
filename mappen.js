// ==========================================================================
// PROVIL TWE — Mappenstructuur Configuratie (mappen.js)
// Plaats dit bestand op de webhost naast index.html en style.css.
// ==========================================================================

const DEFAULT_PORTAL_DATA = {
  folders: [
    {
      id: "tools-mechanica",
      name: "mechanica",
      title: "Mechanica",
      type: "mechanica",
      description: "Interactieve oefeningen en simulaties over mechanica en sterkteleer.",
      items: [
        {
          slug: "worp_toren",
          category: "Mechanica",
          title: "Horizontale en schuine worp vanaf een toren",
          description: "Animatie en berekeningen voor horizontale en schuine worp.",
          image: "",
          path: "Tools_mechanica/Mechanica/Horizontale en schuine worp vanaf een toren.html"
        },
        {
          slug: "ladder_muur",
          category: "Mechanica",
          title: "Ladder tegen de muur",
          description: "Oefening over snelheden bij een ladder tegen een muur.",
          image: "",
          path: "Tools_mechanica/Mechanica/Ladder tegen de muur (oef 2-3 tem 2-5).html"
        },
        {
          slug: "roeiboot_maas",
          category: "Mechanica",
          title: "Roeiboot over de Maas",
          description: "Samengestelde snelheden bij een roeiboot die een rivier oversteekt.",
          image: "",
          path: "Tools_mechanica/Mechanica/Roeiboot over de Maas – samengestelde snelheden.html"
        },
        {
          slug: "snelheden_vallende_man",
          category: "Mechanica",
          title: "Snelheden van A, B en de man tijdens het vallen",
          description: "Analyse van de snelheden tijdens een vallende beweging.",
          image: "",
          path: "Tools_mechanica/Mechanica/Snelheden van A, B en de man tijdens het vallen.html"
        },
        {
          slug: "windas",
          category: "Mechanica",
          title: "Windas – cirkelvormige beweging",
          description: "Kinematica van een windas en cirkelvormige beweging.",
          image: "",
          path: "Tools_mechanica/Mechanica/Windas – cirkelvormige beweging.html"
        },
        {
          slug: "kruk_drijfstang",
          category: "Mechanica",
          title: "Kruk-drijfstangmechanisme",
          description: "Oefening over een kruk-drijfstangmechanisme.",
          image: "",
          path: "Tools_mechanica/Mechanica/kruk-drijfstangmechanisme (oef 2-7).html"
        },
        {
          slug: "blindklinknagels",
          category: "Sterkteleer",
          title: "Blindklinknagels",
          description: "Oefening over blindklinknagels.",
          image: "",
          path: "Tools_mechanica/Sterkteleer/Blindklinknagels.html"
        },
        {
          slug: "spanningsverloop_muur",
          category: "Sterkteleer",
          title: "Spanningsverloop in de muur",
          description: "Visualisatie van het spanningsverloop in een muur.",
          image: "",
          path: "Tools_mechanica/Sterkteleer/Spanningsverloop in de muur.html"
        }
      ]
    },
    {
      id: "tools-projecten",
      name: "projecten",
      title: "Projecten",
      type: "projects",
      description: "Projecttools en praktische toepassingen.",
      items: [
        {
          slug: "eggbot_gcode",
          title: "EGGbot G-code bestuurder",
          description: "Bestuur een EGGbot via gegenereerde G-code.",
          image: "",
          path: "Tools_projecten/EGGbot G-code bestuurder.html"
        },
        {
          slug: "raspberry_pi",
          title: "Raspberry Pi verbinding",
          description: "Hulp en voorbeelden voor de verbinding met een Raspberry Pi.",
          image: "",
          path: "Tools_projecten/Raspberry Pi verbinding.html"
        },
        {
          slug: "mqtt_uitlezer",
          title: "MQTT-uitlezer",
          description: "Lees en interpreteer MQTT-gegevens.",
          image: "",
          path: "Tools_projecten/mqtt-uitlezer.html"
        },
        {
          slug: "schakelaars_symbolen",
          title: "Schakelaars-symbolen",
          description: "Overzicht van elektrische schakelaarsimbolen.",
          image: "",
          path: "Tools_projecten/schakelaars-symbolen-v6.html"
        }
      ]
    },
    {
      id: "tools-python",
      name: "python",
      title: "Python",
      type: "tools",
      description: "Python-simulaties, oefeningen en klaslokaaltools.",
      items: [
        {
          slug: "picogo_simulator",
          title: "PicoGo Klaslokaal Simulator",
          description: "Simuleer en test PicoGo- en MicroPython-code met virtuele sensoren en USB-Pico koppeling.",
          image: "assets/picogo-preview.jpg",
          path: "Tools_python/picogo-simulator.html"
        },
        {
          slug: "pico_simulator",
          title: "Pico-simulator",
          description: "Simuleer en test Pico/Python-code.",
          image: "assets/pico-preview.png",
          path: "Tools_python/pico-simulator_v2_8.html"
        },
        {
          slug: "python-klaslokaal",
          title: "Python-klaslokaal",
          description: "Interactieve Python-omgeving voor in de klas.",
          image: "assets/python-preview.png",
          path: "Tools_python/python-klaslokaal_v1.html"
        }
      ]
    },
    {
      id: "tools-stem-laser",
      name: "stem-laser",
      title: "STEM-laser",
      type: "tools",
      description: "Lasercut-generators voor dozen, stapelboxen en ladeverdelingen.",
      items: [
        {
          slug: "box_met_vingers",
          title: "PROVIL - Box Generator met vingers",
          description: "Ontwerp een doos met vingerverbindingen.",
          image: "assets/Box.png",
          path: "Tools_stem-laser/Provil_Box_Generator_Met_Vingers.html"
        },
        {
          slug: "stapelboxen",
          title: "PROVIL - Stapelboxen Generator",
          description: "Ontwerp lasergesneden stapelboxen.",
          image: "assets/Stapelbox.png",
          path: "Tools_stem-laser/provil_stapelboxen_generator.html"
        },
        {
          slug: "traylayout",
          title: "PROVIL - TrayLayout Generator",
          description: "Ontwerp ladeverdelingen voor opbergboxen.",
          image: "assets/ladeverdeling.png",
          path: "Tools_stem-laser/provil_traylayout_generator.html"
        }
      ]
    }
  ]
};
