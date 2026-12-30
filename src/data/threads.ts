// Seed threads for ZLINE. Read-only. Generated for Milestone 1; edit by hand if needed.
import type { Thread } from '../types/forum';

export const seedThreads: Thread[] = [
  {
    "id": "t-s30-diy",
    "title": "DIY: Sync the twin SU carbs and set valve lash on an L24",
    "body": "A rough idle on a 240Z is often two SU carbs that are out of sync, or valve lash that has drifted. This guide covers both jobs in the order I do them: warm the engine, set the lash, then balance the carbs.",
    "authorId": "u-fairlady",
    "generationId": "s30",
    "categoryId": "diy",
    "type": "diy",
    "tags": [
      "SU carbs",
      "valve lash",
      "L24",
      "tune-up"
    ],
    "photos": [
      {
        "id": "t-s30-diy-ph1",
        "alt": "Sync the twin SU carbs and set valve lash on an L24",
        "placeholderHue": 42
      }
    ],
    "createdAt": "2026-07-18T18:00:00.000Z",
    "updatedAt": "2026-07-19T22:14:00.000Z",
    "viewCount": 317,
    "replyCount": 3,
    "helpfulCount": 10,
    "diy": {
      "difficulty": "Moderate",
      "timeEstimate": "2–3 hours",
      "tools": [
        "Feeler gauge set",
        "Flat screwdriver",
        "12 mm and 14 mm wrenches",
        "Carb balancer (Uni-Syn or similar)",
        "Tachometer",
        "Timing light"
      ],
      "parts": [
        "Valve cover gasket (if the old one is hard)",
        "Carb air filter elements (inspect)"
      ],
      "steps": [
        {
          "n": 1,
          "title": "Warm up and remove the valve cover",
          "body": "Run the engine to normal temperature, then shut it off. Remove the air cleaner and the valve cover. Check the gasket before you reuse it.",
          "tip": "Keep the cover bolts in a tray in order. They are easy to lose in the engine bay."
        },
        {
          "n": 2,
          "title": "Set valve lash",
          "body": "Turn the crank so each valve is fully closed on its base circle, then check the gap between the rocker and the valve stem with a feeler gauge. Adjust with the rocker screw and locknut. Use the clearance listed in the factory service manual for your engine and temperature.",
          "torqueSpecs": [
            {
              "fastener": "Valve lash",
              "value": "See service manual for your L-series engine"
            },
            {
              "fastener": "Valve cover bolts",
              "value": "Snug evenly, see service manual"
            }
          ],
          "tip": "A feeler gauge should slide with light drag, not rattle and not bind."
        },
        {
          "n": 3,
          "title": "Balance the SU carbs",
          "body": "With the engine warm and idling, place the carb balancer over each carb intake in turn. Adjust the throttle linkage so both carbs draw the same airflow. Then set idle speed and mixture.",
          "tip": "Make small changes. The linkage nuts are sensitive, and one flat of a turn can move the balance a lot."
        },
        {
          "n": 4,
          "title": "Check timing and road test",
          "body": "Check ignition timing with a timing light against the manual spec. Refit the air cleaner and road test. The engine should pull evenly with no flat spot at light throttle."
        }
      ]
    },
    "isPinned": true
  },
  {
    "id": "t-s30-builds",
    "title": "Build journal: 1972 240Z restomod, stock look with modern brakes",
    "body": "My goal is a 240Z that looks original but drives better than new. This journal tracks the work from a rusty shell to a sorted driver.",
    "authorId": "u-restore",
    "generationId": "s30",
    "categoryId": "builds",
    "type": "build",
    "tags": [
      "restomod",
      "L24",
      "restoration"
    ],
    "photos": [
      {
        "id": "t-s30-builds-ph1",
        "alt": "1972 Datsun 240Z front three-quarter view",
        "placeholderHue": 42
      },
      {
        "id": "t-s30-builds-ph2",
        "alt": "1972 Datsun 240Z engine bay",
        "placeholderHue": 54
      },
      {
        "id": "t-s30-builds-ph3",
        "alt": "1972 Datsun 240Z wheels",
        "placeholderHue": 66
      }
    ],
    "createdAt": "2026-08-02T22:00:00.000Z",
    "updatedAt": "2026-08-04T02:14:00.000Z",
    "viewCount": 454,
    "replyCount": 3,
    "helpfulCount": 17,
    "build": {
      "vehicleLabel": "1972 Datsun 240Z",
      "power": "About 150 hp at the crank (estimate, mild cam and triple carbs)",
      "keyMods": [
        "Triple Weber 40 carburetors",
        "Mild performance cam",
        "Front and rear disc brake upgrade",
        "Tokico shocks with Eibach springs"
      ],
      "timeline": [
        {
          "id": "s30-b1",
          "date": "2026-03-14",
          "title": "Bought the car",
          "detail": "Solid floors, some rust in the rear hatch area.",
          "category": "Exterior"
        },
        {
          "id": "s30-b2",
          "date": "2026-05-02",
          "title": "Rust repair and paint prep",
          "category": "Exterior"
        },
        {
          "id": "s30-b3",
          "date": "2026-07-19",
          "title": "Engine refresh with triple Webers",
          "category": "Engine"
        },
        {
          "id": "s30-b4",
          "date": "2026-09-27",
          "title": "Disc brake conversion all round",
          "category": "Brakes"
        },
        {
          "id": "s30-b5",
          "date": "2026-11-21",
          "title": "Suspension refresh",
          "detail": "New bushings, shocks, and springs.",
          "category": "Suspension"
        }
      ]
    }
  },
  {
    "id": "t-s30-engine",
    "title": "Triple Weber 40s vs triple Mikuni carbs on an L-series: which is easier to live with?",
    "body": "I am choosing between triple Weber 40 DCOE carbs and triple Mikuni side-draft carbs for my 240Z. I want good street manners and easy tuning. What has your experience been?",
    "authorId": "u-fairlady",
    "generationId": "s30",
    "categoryId": "engine",
    "type": "discussion",
    "tags": [
      "Weber",
      "Mikuni",
      "carburetors",
      "L24"
    ],
    "createdAt": "2026-08-17T17:00:00.000Z",
    "updatedAt": "2026-08-18T21:14:00.000Z",
    "viewCount": 591,
    "replyCount": 3,
    "helpfulCount": 24
  },
  {
    "id": "t-s30-chassis",
    "title": "S30 rear disc brake upgrade: what kits fit and what changes are needed?",
    "body": "My 240Z has rear drums. I want rear discs for better balance. Which kits fit under 14 or 15 inch wheels, and do I need to change the parking brake setup?",
    "authorId": "u-restore",
    "generationId": "s30",
    "categoryId": "chassis",
    "type": "question",
    "tags": [
      "rear disc",
      "brakes",
      "fitment"
    ],
    "createdAt": "2026-09-01T21:00:00.000Z",
    "updatedAt": "2026-09-03T01:14:00.000Z",
    "viewCount": 728,
    "replyCount": 3,
    "helpfulCount": 31
  },
  {
    "id": "t-s30-maintenance",
    "title": "Solved: 240Z runs hot in traffic but cools down on the highway",
    "body": "My 240Z temperature climbs in slow traffic and drops back on the highway. Coolant level is fine. What should I check?",
    "authorId": "u-fairlady",
    "generationId": "s30",
    "categoryId": "maintenance",
    "type": "question",
    "tags": [
      "overheating",
      "cooling",
      "fan clutch"
    ],
    "createdAt": "2026-09-16T16:00:00.000Z",
    "updatedAt": "2026-09-18T05:51:00.000Z",
    "viewCount": 865,
    "replyCount": 4,
    "helpfulCount": 38,
    "isSolved": true,
    "solutionPostId": "p-s30-maintenance-2"
  },
  {
    "id": "t-s30-marketplace",
    "title": "FS: Pair of rebuilt SU carburetors for L24 / L26",
    "body": "Rebuilt twin SU carbs from a 240Z. New needles, jets, and throttle shafts. Ready to fit. Local pickup preferred.",
    "authorId": "u-fairlady",
    "generationId": "s30",
    "categoryId": "marketplace",
    "type": "fs",
    "tags": [
      "FS",
      "SU carbs",
      "L24"
    ],
    "photos": [
      {
        "id": "t-s30-marketplace-ph1",
        "alt": "Pair of rebuilt SU carburetors for L24 / L26",
        "placeholderHue": 42
      }
    ],
    "createdAt": "2026-10-06T20:00:00.000Z",
    "updatedAt": "2026-10-08T00:14:00.000Z",
    "viewCount": 1002,
    "replyCount": 3,
    "helpfulCount": 5,
    "marketplace": {
      "listingType": "FS",
      "price": 650,
      "currency": "CAD",
      "location": "Montreal, QC",
      "condition": "Good",
      "fits": [
        "s30"
      ],
      "status": "available"
    }
  },
  {
    "id": "t-s130-diy",
    "title": "DIY: L28ET timing check and boost inspection on a 280ZX Turbo",
    "body": "Before you chase boost problems on an L28ET, confirm base ignition timing and look over the boost control parts. This guide walks through a safe inspection.",
    "authorId": "u-zx79",
    "generationId": "s130",
    "categoryId": "diy",
    "type": "diy",
    "tags": [
      "L28ET",
      "timing",
      "boost",
      "turbo"
    ],
    "photos": [
      {
        "id": "t-s130-diy-ph1",
        "alt": "L28ET timing check and boost inspection on a 280ZX Turbo",
        "placeholderHue": 28
      }
    ],
    "createdAt": "2026-10-21T15:00:00.000Z",
    "updatedAt": "2026-10-23T04:51:00.000Z",
    "viewCount": 1139,
    "replyCount": 4,
    "helpfulCount": 12,
    "diy": {
      "difficulty": "Moderate",
      "timeEstimate": "1–2 hours",
      "tools": [
        "Timing light",
        "Boost gauge",
        "Flashlight and mirror",
        "Hose clamp pliers",
        "Basic socket set"
      ],
      "parts": [
        "Vacuum hose (replace any cracked hose)",
        "Small hose clamps"
      ],
      "steps": [
        {
          "n": 1,
          "title": "Inspect vacuum and boost hoses",
          "body": "With the engine cold, check every small hose on the intake, the wastegate actuator, and the boost control solenoid. Replace any hose that is hard or cracked."
        },
        {
          "n": 2,
          "title": "Check base timing",
          "body": "Warm the engine. Connect the timing light to cylinder 1 and read the timing mark. Compare it with the spec on the under-hood label or in the service manual. Adjust by loosening the distributor hold-down and turning the distributor.",
          "torqueSpecs": [
            {
              "fastener": "Distributor hold-down",
              "value": "See service manual"
            }
          ]
        },
        {
          "n": 3,
          "title": "Check boost on a road test",
          "body": "Fit a boost gauge where you can see it. Drive gently and watch peak boost under full throttle in a safe place. Boost should be steady and close to the factory level.",
          "tip": "Boost that creeps up as the pull goes on can point to a wastegate or actuator problem. Do not keep pulling if boost goes well past stock."
        },
        {
          "n": 4,
          "title": "Inspect the turbo oil feed and drain",
          "body": "Look for oil weeping at the turbo oil feed line and the drain. Old banjo washers are a common leak source. Replace crush washers if you disturb the fittings."
        }
      ]
    }
  },
  {
    "id": "t-s130-builds",
    "title": "Build journal: 1982 280ZX Turbo street build",
    "body": "A clean 280ZX Turbo that I am building for weekend drives and occasional autocross.",
    "authorId": "u-zx79",
    "generationId": "s130",
    "categoryId": "builds",
    "type": "build",
    "tags": [
      "L28ET",
      "street build",
      "autocross"
    ],
    "photos": [
      {
        "id": "t-s130-builds-ph1",
        "alt": "1982 Datsun 280ZX Turbo front three-quarter view",
        "placeholderHue": 28
      },
      {
        "id": "t-s130-builds-ph2",
        "alt": "1982 Datsun 280ZX Turbo engine bay",
        "placeholderHue": 40
      },
      {
        "id": "t-s130-builds-ph3",
        "alt": "1982 Datsun 280ZX Turbo wheels",
        "placeholderHue": 52
      }
    ],
    "createdAt": "2026-11-05T19:00:00.000Z",
    "updatedAt": "2026-11-06T23:14:00.000Z",
    "viewCount": 1276,
    "replyCount": 3,
    "helpfulCount": 19,
    "build": {
      "vehicleLabel": "1982 Datsun 280ZX Turbo",
      "power": "About 200 hp at the crank (owner estimate)",
      "keyMods": [
        "Upgraded turbo oil feed line",
        "3 inch exhaust",
        "Adjustable coilovers",
        "Front strut brace"
      ],
      "timeline": [
        {
          "id": "s130-b1",
          "date": "2026-04-10",
          "title": "Bought the car",
          "category": "Exterior"
        },
        {
          "id": "s130-b2",
          "date": "2026-06-15",
          "title": "Turbo oil line upgrade",
          "category": "Engine"
        },
        {
          "id": "s130-b3",
          "date": "2026-08-30",
          "title": "Exhaust upgrade",
          "category": "Engine"
        },
        {
          "id": "s130-b4",
          "date": "2026-10-18",
          "title": "Coilovers and alignment",
          "category": "Suspension"
        }
      ]
    }
  },
  {
    "id": "t-s130-engine",
    "title": "L28ET turbo oil line upgrade: braided feed line worth it?",
    "body": "My 280ZX Turbo has the original oil feed line. I read that the old line can restrict oil or leak. Is a braided stainless feed line worth fitting?",
    "authorId": "u-zx79",
    "generationId": "s130",
    "categoryId": "engine",
    "type": "question",
    "tags": [
      "L28ET",
      "oil line",
      "turbo"
    ],
    "createdAt": "2026-11-20T14:00:00.000Z",
    "updatedAt": "2026-11-21T18:14:00.000Z",
    "viewCount": 1413,
    "replyCount": 3,
    "helpfulCount": 26
  },
  {
    "id": "t-s130-chassis",
    "title": "280ZX suspension refresh: bushings, shocks, and ride height advice",
    "body": "My ZX feels floaty. I want a refresh that keeps it comfortable but tighter. What bushings and shocks do you recommend?",
    "authorId": "u-zx79",
    "generationId": "s130",
    "categoryId": "chassis",
    "type": "discussion",
    "tags": [
      "suspension",
      "bushings",
      "shocks"
    ],
    "createdAt": "2026-12-05T18:00:00.000Z",
    "updatedAt": "2026-12-06T22:14:00.000Z",
    "viewCount": 1550,
    "replyCount": 3,
    "helpfulCount": 33
  },
  {
    "id": "t-s130-maintenance",
    "title": "Solved: 280ZX dash cracks and the top pad lifts near the windshield",
    "body": "The dash pad on my ZX is cracked and lifting at the front edge. Is dash removal hard, and how do you repair the pad?",
    "authorId": "u-zx79",
    "generationId": "s130",
    "categoryId": "maintenance",
    "type": "question",
    "tags": [
      "dash",
      "interior",
      "dash removal"
    ],
    "createdAt": "2026-06-30T22:00:00.000Z",
    "updatedAt": "2026-07-02T02:14:00.000Z",
    "viewCount": 1687,
    "replyCount": 3,
    "helpfulCount": 40,
    "isSolved": true,
    "solutionPostId": "p-s130-maintenance-1"
  },
  {
    "id": "t-s130-marketplace",
    "title": "WTB: 280ZX Turbo T-top panels in good condition",
    "body": "Looking for a pair of T-top panels for an S130 280ZX with good seals and no cracks. Can pick up in Ontario or Quebec.",
    "authorId": "u-zx79",
    "generationId": "s130",
    "categoryId": "marketplace",
    "type": "wtb",
    "tags": [
      "WTB",
      "T-tops",
      "S130"
    ],
    "photos": [
      {
        "id": "t-s130-marketplace-ph1",
        "alt": "280ZX Turbo T-top panels in good condition",
        "placeholderHue": 28
      }
    ],
    "createdAt": "2026-07-15T17:00:00.000Z",
    "updatedAt": "2026-07-16T21:14:00.000Z",
    "viewCount": 1824,
    "replyCount": 3,
    "helpfulCount": 7,
    "marketplace": {
      "listingType": "WTB",
      "price": null,
      "currency": "CAD",
      "location": "Ottawa, ON",
      "condition": "Good",
      "fits": [
        "s130"
      ],
      "status": "available"
    }
  },
  {
    "id": "t-z31-diy",
    "title": "DIY: Z31 VG30 timing belt and crank angle sensor (CHTS) refresh",
    "body": "The VG30 uses a timing belt, and the crank angle sensor sits behind the timing covers. Many owners replace the sensor while the belt is off, because access is easy then. Here is the full sequence.",
    "authorId": "u-shiro",
    "generationId": "z31",
    "categoryId": "diy",
    "type": "diy",
    "tags": [
      "timing belt",
      "CHTS",
      "VG30E",
      "VG30ET"
    ],
    "photos": [
      {
        "id": "t-z31-diy-ph1",
        "alt": "Z31 VG30 timing belt and crank angle sensor (CHTS) refresh",
        "placeholderHue": 210
      }
    ],
    "createdAt": "2026-07-30T21:00:00.000Z",
    "updatedAt": "2026-08-01T01:14:00.000Z",
    "viewCount": 1961,
    "replyCount": 3,
    "helpfulCount": 14,
    "diy": {
      "difficulty": "Hard",
      "timeEstimate": "6–8 hours",
      "tools": [
        "Socket set, metric",
        "Breaker bar",
        "Torque wrench",
        "Harmonic balancer puller",
        "Jack and jack stands",
        "Paint marker"
      ],
      "parts": [
        "Timing belt",
        "Tensioner and idler (inspect or replace)",
        "Crank angle sensor",
        "Water pump (recommended)",
        "Front crank seal"
      ],
      "steps": [
        {
          "n": 1,
          "title": "Set cylinder 1 to TDC",
          "body": "Disconnect the battery. Remove the accessory belts and the upper timing covers. Turn the crank clockwise until the timing marks line up at TDC on the compression stroke. Mark the belt direction if you plan to reuse it for reference."
        },
        {
          "n": 2,
          "title": "Remove the crank pulley and lower cover",
          "body": "Hold the crank and remove the crank pulley bolt with a breaker bar. Use a puller if the pulley is stuck. Remove the lower cover.",
          "torqueSpecs": [
            {
              "fastener": "Crank pulley bolt",
              "value": "See service manual"
            }
          ],
          "tip": "Never use an impact on reassembly unless the manual allows it. Use a torque wrench."
        },
        {
          "n": 3,
          "title": "Replace the belt, tensioner, and sensor",
          "body": "Release the tensioner and remove the old belt. Replace the crank angle sensor behind the covers. Fit the new belt without kinking it, keeping the cam and crank marks aligned. Set belt tension as the manual describes."
        },
        {
          "n": 4,
          "title": "Turn the engine by hand twice",
          "body": "Rotate the crank two full turns by hand and confirm all timing marks line up again. If a mark is off, stop and redo the belt.",
          "tip": "This hand check is the most important step. Do not skip it."
        },
        {
          "n": 5,
          "title": "Reassemble and test",
          "body": "Refit the covers, pulley, and accessory belts. Reconnect the battery, start the engine, and check idle and timing. Listen for any rubbing from the covers."
        }
      ]
    }
  },
  {
    "id": "t-z31-builds",
    "title": "Build journal: 1987 300ZX Turbo Shiro Special tribute",
    "body": "Building a tribute to the 1988 Shiro Special, with period-correct wheels and a sorted VG30ET.",
    "authorId": "u-shiro",
    "generationId": "z31",
    "categoryId": "builds",
    "type": "build",
    "tags": [
      "Shiro Special",
      "VG30ET",
      "tribute"
    ],
    "photos": [
      {
        "id": "t-z31-builds-ph1",
        "alt": "1987 Nissan 300ZX Turbo front three-quarter view",
        "placeholderHue": 210
      },
      {
        "id": "t-z31-builds-ph2",
        "alt": "1987 Nissan 300ZX Turbo engine bay",
        "placeholderHue": 222
      },
      {
        "id": "t-z31-builds-ph3",
        "alt": "1987 Nissan 300ZX Turbo wheels",
        "placeholderHue": 234
      }
    ],
    "createdAt": "2026-08-14T16:00:00.000Z",
    "updatedAt": "2026-08-15T20:14:00.000Z",
    "viewCount": 2098,
    "replyCount": 3,
    "helpfulCount": 21,
    "build": {
      "vehicleLabel": "1987 Nissan 300ZX Turbo",
      "power": "About 220 hp at the crank (owner estimate)",
      "keyMods": [
        "Shiro style wheels",
        "Boost gauge and boost controller",
        "Polyurethane bushings",
        "Stainless exhaust"
      ],
      "timeline": [
        {
          "id": "z31-b1",
          "date": "2026-02-20",
          "title": "Found a clean turbo coupe",
          "category": "Exterior"
        },
        {
          "id": "z31-b2",
          "date": "2026-05-11",
          "title": "Timing belt and CHTS replacement",
          "category": "Engine"
        },
        {
          "id": "z31-b3",
          "date": "2026-08-08",
          "title": "Wheels and tires",
          "category": "Wheels"
        },
        {
          "id": "z31-b4",
          "date": "2026-11-02",
          "title": "Bushings and alignment",
          "category": "Suspension"
        }
      ]
    }
  },
  {
    "id": "t-z31-engine",
    "title": "VG30ET boost leak: hiss under load, boost tops out low",
    "body": "My 300ZX Turbo hisses under boost and the gauge stops lower than normal. Where should I look first for a boost leak?",
    "authorId": "u-shiro",
    "generationId": "z31",
    "categoryId": "engine",
    "type": "question",
    "tags": [
      "VG30ET",
      "boost leak",
      "turbo"
    ],
    "createdAt": "2026-08-29T20:00:00.000Z",
    "updatedAt": "2026-08-31T00:14:00.000Z",
    "viewCount": 2235,
    "replyCount": 3,
    "helpfulCount": 28
  },
  {
    "id": "t-z31-chassis",
    "title": "Z31 wheel fitment: what sizes and offsets clear the brakes?",
    "body": "I want wider wheels on my 300ZX without rubbing. What sizes and offsets have worked for you?",
    "authorId": "u-shiro",
    "generationId": "z31",
    "categoryId": "chassis",
    "type": "question",
    "tags": [
      "wheel fitment",
      "offset",
      "16 inch"
    ],
    "createdAt": "2026-09-18T15:00:00.000Z",
    "updatedAt": "2026-09-19T19:14:00.000Z",
    "viewCount": 2372,
    "replyCount": 3,
    "helpfulCount": 35
  },
  {
    "id": "t-z31-maintenance",
    "title": "Solved: Z31 digital dash segments missing or flickering",
    "body": "Parts of my digital dash are missing segments and the display flickers over bumps. Is this the display or the connections?",
    "authorId": "u-shiro",
    "generationId": "z31",
    "categoryId": "maintenance",
    "type": "question",
    "tags": [
      "digital dash",
      "electronics",
      "capacitors"
    ],
    "createdAt": "2026-10-03T19:00:00.000Z",
    "updatedAt": "2026-10-05T08:51:00.000Z",
    "viewCount": 2509,
    "replyCount": 4,
    "helpfulCount": 42,
    "isSolved": true,
    "solutionPostId": "p-z31-maintenance-3"
  },
  {
    "id": "t-z31-marketplace",
    "title": "FS: Z31 digital dash cluster, working",
    "body": "Digital dash cluster from a 1986 300ZX. All segments work after a capacitor refresh. Sold as removed.",
    "authorId": "u-shiro",
    "generationId": "z31",
    "categoryId": "marketplace",
    "type": "fs",
    "tags": [
      "FS",
      "digital dash",
      "Z31"
    ],
    "photos": [
      {
        "id": "t-z31-marketplace-ph1",
        "alt": "Z31 digital dash cluster, working",
        "placeholderHue": 210
      }
    ],
    "createdAt": "2026-10-18T14:00:00.000Z",
    "updatedAt": "2026-10-19T18:14:00.000Z",
    "viewCount": 246,
    "replyCount": 3,
    "helpfulCount": 9,
    "marketplace": {
      "listingType": "FS",
      "price": 300,
      "currency": "USD",
      "location": "Buffalo, NY",
      "condition": "Good",
      "fits": [
        "z31"
      ],
      "status": "pending"
    }
  },
  {
    "id": "t-z32-diy",
    "title": "DIY: Z32 120k service, timing belt and PTU overview",
    "body": "The Z32 needs a timing belt service at the interval in the manual, often called the 120k service in North America. The power transistor unit (PTU) on the coil packs is another common wear item. This guide covers planning and the key checks.",
    "authorId": "u-tt90",
    "generationId": "z32",
    "categoryId": "diy",
    "type": "diy",
    "tags": [
      "timing belt",
      "PTU",
      "VG30DETT",
      "120k service"
    ],
    "photos": [
      {
        "id": "t-z32-diy-ph1",
        "alt": "Z32 120k service, timing belt and PTU overview",
        "placeholderHue": 217
      }
    ],
    "createdAt": "2026-11-02T18:00:00.000Z",
    "updatedAt": "2026-11-04T07:51:00.000Z",
    "viewCount": 383,
    "replyCount": 4,
    "helpfulCount": 16,
    "diy": {
      "difficulty": "Hard",
      "timeEstimate": "1–2 days",
      "tools": [
        "Metric socket set",
        "Torque wrench",
        "Crank pulley holder",
        "Belt tension gauge (optional)",
        "Multimeter",
        "Service manual"
      ],
      "parts": [
        "Timing belt kit (belt, tensioner, idlers)",
        "Water pump",
        "Cam and crank seals",
        "Coolant",
        "PTU (if faulty)"
      ],
      "steps": [
        {
          "n": 1,
          "title": "Plan the job and gather parts",
          "body": "The Z32 engine bay is tight. Many owners remove the radiator fans and shroud, and sometimes the radiator, for access. Order the full kit before you start."
        },
        {
          "n": 2,
          "title": "Align timing marks",
          "body": "Set the engine at TDC on cylinder 1 compression. Confirm the cam sprocket marks and crank mark before you remove the belt.",
          "tip": "Take photos of the marks before removal. They help a lot during reassembly."
        },
        {
          "n": 3,
          "title": "Replace belt, tensioner, idlers, and water pump",
          "body": "Remove the old parts, fit the new ones, and route the belt exactly as shown in the manual. Torque fasteners to the manual values.",
          "torqueSpecs": [
            {
              "fastener": "Crank pulley bolt",
              "value": "See service manual"
            },
            {
              "fastener": "Tensioner and idler bolts",
              "value": "See service manual"
            },
            {
              "fastener": "Water pump bolts",
              "value": "See service manual"
            }
          ]
        },
        {
          "n": 4,
          "title": "Check the PTU",
          "body": "The PTU switches the coil packs. A failing PTU can cause misfires, a rough idle, or a no-start when hot. Test it with the procedure in the service manual, or swap in a known good unit."
        },
        {
          "n": 5,
          "title": "Verify and refill",
          "body": "Turn the engine by hand two full turns and recheck marks. Refill and bleed coolant. Start the engine and check for leaks and smooth idle."
        }
      ]
    },
    "isPinned": true
  },
  {
    "id": "t-z32-builds",
    "title": "Build journal: 1993 300ZX Twin Turbo, 450 whp street car",
    "body": "Long-term twin turbo build. The goal is a reliable 450 whp street car that still drives well every day.",
    "authorId": "u-tt90",
    "generationId": "z32",
    "categoryId": "builds",
    "type": "build",
    "tags": [
      "VG30DETT",
      "twin turbo",
      "build log"
    ],
    "photos": [
      {
        "id": "t-z32-builds-ph1",
        "alt": "1993 Nissan 300ZX Twin Turbo front three-quarter view",
        "placeholderHue": 217
      },
      {
        "id": "t-z32-builds-ph2",
        "alt": "1993 Nissan 300ZX Twin Turbo engine bay",
        "placeholderHue": 229
      },
      {
        "id": "t-z32-builds-ph3",
        "alt": "1993 Nissan 300ZX Twin Turbo wheels",
        "placeholderHue": 241
      }
    ],
    "createdAt": "2026-09-16T16:00:00.000Z",
    "updatedAt": "2026-09-18T05:51:00.000Z",
    "viewCount": 520,
    "replyCount": 4,
    "helpfulCount": 23,
    "build": {
      "vehicleLabel": "1993 Nissan 300ZX Twin Turbo",
      "power": "448 whp on 93 octane",
      "keyMods": [
        "Upgraded twin turbos",
        "Front mount intercoolers",
        "High flow fuel injectors",
        "Standalone ECU tune",
        "Coilovers"
      ],
      "timeline": [
        {
          "id": "z32-b1",
          "date": "2026-01-25",
          "title": "Baseline dyno",
          "detail": "298 whp stock.",
          "category": "Engine"
        },
        {
          "id": "z32-b2",
          "date": "2026-04-19",
          "title": "Front mount intercoolers",
          "category": "Engine"
        },
        {
          "id": "z32-b3",
          "date": "2026-06-28",
          "title": "Injectors and fuel pump",
          "category": "Engine"
        },
        {
          "id": "z32-b4",
          "date": "2026-09-06",
          "title": "Upgraded turbos and tune",
          "detail": "448 whp.",
          "category": "Engine"
        },
        {
          "id": "z32-b5",
          "date": "2026-11-15",
          "title": "Coilovers and wheels",
          "category": "Suspension"
        }
      ]
    }
  },
  {
    "id": "t-z32-engine",
    "title": "Z32 plenum pull: what should I replace while the plenum is off?",
    "body": "I am pulling the upper plenum on my VG30DETT to fix a vacuum leak. What parts do you replace while you have access?",
    "authorId": "u-tt90",
    "generationId": "z32",
    "categoryId": "engine",
    "type": "discussion",
    "tags": [
      "plenum",
      "VG30DETT",
      "vacuum leak"
    ],
    "createdAt": "2026-10-06T20:00:00.000Z",
    "updatedAt": "2026-10-08T09:51:00.000Z",
    "viewCount": 657,
    "replyCount": 4,
    "helpfulCount": 30
  },
  {
    "id": "t-z32-chassis",
    "title": "Z32 brake upgrade options and wheel clearance",
    "body": "Looking to improve brake feel on my twin turbo for canyon driving. Which upgrades fit, and what wheel size do they need?",
    "authorId": "u-tt90",
    "generationId": "z32",
    "categoryId": "chassis",
    "type": "discussion",
    "tags": [
      "brakes",
      "wheel fitment",
      "17 inch"
    ],
    "createdAt": "2026-10-21T15:00:00.000Z",
    "updatedAt": "2026-10-22T19:14:00.000Z",
    "viewCount": 794,
    "replyCount": 3,
    "helpfulCount": 37
  },
  {
    "id": "t-z32-maintenance",
    "title": "Z32 battery drains overnight: where to start?",
    "body": "My 300ZX battery is flat after two days parked. New battery. How do I find the draw?",
    "authorId": "u-tt90",
    "generationId": "z32",
    "categoryId": "maintenance",
    "type": "question",
    "tags": [
      "battery drain",
      "electrical",
      "parasitic draw"
    ],
    "createdAt": "2026-11-05T19:00:00.000Z",
    "updatedAt": "2026-11-06T23:14:00.000Z",
    "viewCount": 931,
    "replyCount": 3,
    "helpfulCount": 4
  },
  {
    "id": "t-z32-marketplace",
    "title": "FS: Z32 twin turbo front mount intercooler kit",
    "body": "Front mount intercooler kit for VG30DETT. Includes piping and couplers. Removed from a running car during an upgrade.",
    "authorId": "u-tt90",
    "generationId": "z32",
    "categoryId": "marketplace",
    "type": "fs",
    "tags": [
      "FS",
      "intercooler",
      "VG30DETT"
    ],
    "photos": [
      {
        "id": "t-z32-marketplace-ph1",
        "alt": "Z32 twin turbo front mount intercooler kit",
        "placeholderHue": 217
      }
    ],
    "createdAt": "2026-11-20T14:00:00.000Z",
    "updatedAt": "2026-11-21T18:14:00.000Z",
    "viewCount": 1068,
    "replyCount": 3,
    "helpfulCount": 11,
    "marketplace": {
      "listingType": "FS",
      "price": 550,
      "currency": "USD",
      "location": "Seattle, WA",
      "condition": "Good",
      "fits": [
        "z32"
      ],
      "status": "available"
    }
  },
  {
    "id": "t-z33-diy",
    "title": "DIY: VQ35DE oil gallery gasket replacement and diff bushing notes",
    "body": "Early VQ35DE engines (mainly 2003 to early 2005) can lose oil pressure when the paper oil gallery gaskets in the timing cover fail. This guide explains the repair and adds notes on the rear differential bushings.",
    "authorId": "u-hr",
    "generationId": "z33",
    "categoryId": "diy",
    "type": "diy",
    "tags": [
      "gallery gasket",
      "VQ35DE",
      "oil pressure",
      "diff bushing"
    ],
    "photos": [
      {
        "id": "t-z33-diy-ph1",
        "alt": "VQ35DE oil gallery gasket replacement and diff bushing notes",
        "placeholderHue": 24
      }
    ],
    "createdAt": "2026-12-05T18:00:00.000Z",
    "updatedAt": "2026-12-06T22:14:00.000Z",
    "viewCount": 1205,
    "replyCount": 3,
    "helpfulCount": 18,
    "diy": {
      "difficulty": "Hard",
      "timeEstimate": "1–2 days",
      "tools": [
        "Metric socket set",
        "Torque wrench",
        "Oil pressure gauge",
        "Gasket scraper",
        "RTV sealant",
        "Jack and jack stands"
      ],
      "parts": [
        "Upgraded metal gallery gaskets",
        "Timing cover gasket and seals",
        "Water pump and timing chain parts (inspect)",
        "Engine oil and filter",
        "Coolant"
      ],
      "steps": [
        {
          "n": 1,
          "title": "Confirm low oil pressure",
          "body": "Fit a mechanical oil pressure gauge and compare hot idle and cruising pressure with the service manual values. Low hot idle pressure on an early DE points to the gallery gaskets."
        },
        {
          "n": 2,
          "title": "Remove the timing cover",
          "body": "Drain oil and coolant. Remove the front accessories, valve covers as needed, and the timing cover. Keep track of bolt lengths.",
          "tip": "Draw a bolt map on cardboard. The timing cover uses several bolt lengths."
        },
        {
          "n": 3,
          "title": "Replace the gallery gaskets",
          "body": "Remove the paper gaskets and fit the upgraded metal gaskets. Clean all sealing surfaces and apply sealant only where the manual shows."
        },
        {
          "n": 4,
          "title": "Reassemble and torque",
          "body": "Refit the timing cover and torque in the manual sequence.",
          "torqueSpecs": [
            {
              "fastener": "Timing cover bolts",
              "value": "See service manual, tighten in sequence"
            },
            {
              "fastener": "Oil drain plug",
              "value": "See service manual"
            }
          ]
        },
        {
          "n": 5,
          "title": "Check the differential bushings",
          "body": "While the car is raised, inspect the rear subframe and differential bushings for cracks or movement. Worn bushings cause a clunk on throttle changes."
        },
        {
          "n": 6,
          "title": "Verify oil pressure",
          "body": "Refill fluids, start the engine, and confirm hot oil pressure is back in range with the mechanical gauge."
        }
      ]
    }
  },
  {
    "id": "t-z33-builds",
    "title": "Build journal: 2004 350Z Track, naturally aspirated canyon car",
    "body": "A naturally aspirated 350Z Track built for canyon roads and track days.",
    "authorId": "u-hr",
    "generationId": "z33",
    "categoryId": "builds",
    "type": "build",
    "tags": [
      "VQ35DE",
      "track",
      "naturally aspirated"
    ],
    "photos": [
      {
        "id": "t-z33-builds-ph1",
        "alt": "2004 Nissan 350Z Track front three-quarter view",
        "placeholderHue": 24
      },
      {
        "id": "t-z33-builds-ph2",
        "alt": "2004 Nissan 350Z Track engine bay",
        "placeholderHue": 36
      },
      {
        "id": "t-z33-builds-ph3",
        "alt": "2004 Nissan 350Z Track wheels",
        "placeholderHue": 48
      }
    ],
    "createdAt": "2026-06-30T22:00:00.000Z",
    "updatedAt": "2026-07-02T02:14:00.000Z",
    "viewCount": 1342,
    "replyCount": 3,
    "helpfulCount": 25,
    "build": {
      "vehicleLabel": "2004 Nissan 350Z Track",
      "power": "262 whp",
      "keyMods": [
        "Cold air intake",
        "Cat-back exhaust",
        "Brembo brake upgrade",
        "Coilovers",
        "18 inch wheels"
      ],
      "timeline": [
        {
          "id": "z33-b1",
          "date": "2026-03-30",
          "title": "Intake and exhaust",
          "category": "Engine"
        },
        {
          "id": "z33-b2",
          "date": "2026-06-07",
          "title": "Brembo brake swap",
          "category": "Brakes"
        },
        {
          "id": "z33-b3",
          "date": "2026-08-23",
          "title": "Coilovers and corner balance",
          "category": "Suspension"
        },
        {
          "id": "z33-b4",
          "date": "2026-10-25",
          "title": "Wheels and tires",
          "detail": "18x9.5 +22 with 255/40R18.",
          "category": "Wheels"
        }
      ]
    }
  },
  {
    "id": "t-z33-engine",
    "title": "VQ35HR vs VQ35DE: is the HR worth the swap or the price premium?",
    "body": "Looking at 350Z model years. The HR came in 2007 and 2008 with more power and a higher redline. Is it worth paying more?",
    "authorId": "u-hr",
    "generationId": "z33",
    "categoryId": "engine",
    "type": "discussion",
    "tags": [
      "VQ35HR",
      "VQ35DE",
      "engine comparison"
    ],
    "createdAt": "2026-07-15T17:00:00.000Z",
    "updatedAt": "2026-07-16T21:14:00.000Z",
    "viewCount": 1479,
    "replyCount": 3,
    "helpfulCount": 32
  },
  {
    "id": "t-z33-chassis",
    "title": "350Z wheel fitment: 18x9.5 +22 with 255/40R18, any rubbing?",
    "body": "Planning 18x9.5 +22 wheels with 255/40R18 tires on my 350Z on coilovers. Will this rub on the fenders or inner liners?",
    "authorId": "u-drift",
    "generationId": "z33",
    "categoryId": "chassis",
    "type": "question",
    "tags": [
      "18x9.5 +22",
      "255/40R18",
      "wheel fitment"
    ],
    "createdAt": "2026-07-30T21:00:00.000Z",
    "updatedAt": "2026-08-01T01:14:00.000Z",
    "viewCount": 1616,
    "replyCount": 3,
    "helpfulCount": 39
  },
  {
    "id": "t-z33-maintenance",
    "title": "Solved: 350Z window drops slightly when opening the door",
    "body": "The driver window on my 350Z does not drop when I open the door, so it catches on the seal. How do I fix it?",
    "authorId": "u-hr",
    "generationId": "z33",
    "categoryId": "maintenance",
    "type": "question",
    "tags": [
      "window",
      "door",
      "reset"
    ],
    "createdAt": "2026-08-14T16:00:00.000Z",
    "updatedAt": "2026-08-15T20:14:00.000Z",
    "viewCount": 1753,
    "replyCount": 3,
    "helpfulCount": 6,
    "isSolved": true,
    "solutionPostId": "p-z33-maintenance-2"
  },
  {
    "id": "t-z33-marketplace",
    "title": "FS: 350Z Brembo brake calipers and rotors, front and rear",
    "body": "Brembo brake set from a 350Z. Front four-piston and rear two-piston calipers with rotors. Pads are about half worn.",
    "authorId": "u-hr",
    "generationId": "z33",
    "categoryId": "marketplace",
    "type": "fs",
    "tags": [
      "FS",
      "Brembo",
      "brakes"
    ],
    "photos": [
      {
        "id": "t-z33-marketplace-ph1",
        "alt": "350Z Brembo brake calipers and rotors, front and rear",
        "placeholderHue": 24
      }
    ],
    "createdAt": "2026-08-29T20:00:00.000Z",
    "updatedAt": "2026-08-31T00:14:00.000Z",
    "viewCount": 1890,
    "replyCount": 3,
    "helpfulCount": 13,
    "marketplace": {
      "listingType": "FS",
      "price": 1200,
      "currency": "CAD",
      "location": "Toronto, ON",
      "condition": "Good",
      "fits": [
        "z33",
        "z34"
      ],
      "status": "available"
    }
  },
  {
    "id": "t-z34-diy",
    "title": "DIY: 370Z CSC delete and oil cooler install",
    "body": "The concentric slave cylinder (CSC) inside the bell housing is a known weak point on manual 370Z cars. A CSC delete moves the slave cylinder outside the bell housing. This guide also covers adding an oil cooler for track use.",
    "authorId": "u-vq37",
    "generationId": "z34",
    "categoryId": "diy",
    "type": "diy",
    "tags": [
      "CSC delete",
      "clutch",
      "oil cooler",
      "VQ37VHR"
    ],
    "photos": [
      {
        "id": "t-z34-diy-ph1",
        "alt": "370Z CSC delete and oil cooler install",
        "placeholderHue": 270
      }
    ],
    "createdAt": "2026-09-18T15:00:00.000Z",
    "updatedAt": "2026-09-20T04:51:00.000Z",
    "viewCount": 2027,
    "replyCount": 4,
    "helpfulCount": 20,
    "diy": {
      "difficulty": "Hard",
      "timeEstimate": "1 day",
      "tools": [
        "Transmission jack",
        "Metric socket set",
        "Torque wrench",
        "Clutch alignment tool",
        "Flare nut wrenches",
        "Jack and jack stands"
      ],
      "parts": [
        "CSC delete kit with external slave cylinder",
        "Clutch kit (if worn)",
        "Rear main seal (inspect)",
        "Oil cooler kit",
        "Brake fluid",
        "Engine oil"
      ],
      "steps": [
        {
          "n": 1,
          "title": "Support the car safely",
          "body": "Raise the car on a lift or on jack stands rated for the load. Disconnect the battery."
        },
        {
          "n": 2,
          "title": "Remove the transmission",
          "body": "Remove the driveshaft, exhaust sections in the way, shifter, and transmission mounts. Support the transmission and remove the bell housing bolts.",
          "tip": "Label every electrical connector with tape before you unplug it."
        },
        {
          "n": 3,
          "title": "Remove the CSC and fit the delete",
          "body": "Remove the internal CSC. Fit the delete kit parts as the kit instructions describe, and install the clutch if you are replacing it.",
          "torqueSpecs": [
            {
              "fastener": "Pressure plate bolts",
              "value": "See service manual"
            },
            {
              "fastener": "Bell housing bolts",
              "value": "See service manual"
            },
            {
              "fastener": "Flywheel bolts",
              "value": "See service manual"
            }
          ]
        },
        {
          "n": 4,
          "title": "Reinstall and bleed the clutch",
          "body": "Reinstall the transmission, then bleed the clutch hydraulic system until the pedal is firm."
        },
        {
          "n": 5,
          "title": "Install the oil cooler",
          "body": "Mount the oil cooler where it gets airflow, route the lines away from hot exhaust and moving parts, and fit the sandwich plate or adapter. Refill oil and check the level after a short run.",
          "tip": "Check for leaks after the first drive and again after the first heat cycle."
        }
      ]
    }
  },
  {
    "id": "t-z34-builds",
    "title": "Build journal: 2016 370Z NISMO, track focused",
    "body": "My 370Z NISMO build for track days. Focus on cooling, brakes, and driver comfort.",
    "authorId": "u-nismo",
    "generationId": "z34",
    "categoryId": "builds",
    "type": "build",
    "tags": [
      "NISMO",
      "track",
      "VQ37VHR"
    ],
    "photos": [
      {
        "id": "t-z34-builds-ph1",
        "alt": "2016 Nissan 370Z NISMO front three-quarter view",
        "placeholderHue": 270
      },
      {
        "id": "t-z34-builds-ph2",
        "alt": "2016 Nissan 370Z NISMO engine bay",
        "placeholderHue": 282
      },
      {
        "id": "t-z34-builds-ph3",
        "alt": "2016 Nissan 370Z NISMO wheels",
        "placeholderHue": 294
      }
    ],
    "createdAt": "2026-10-03T19:00:00.000Z",
    "updatedAt": "2026-10-04T23:14:00.000Z",
    "viewCount": 2164,
    "replyCount": 3,
    "helpfulCount": 27,
    "build": {
      "vehicleLabel": "2016 Nissan 370Z NISMO",
      "power": "318 whp",
      "keyMods": [
        "Oil cooler",
        "CSC delete",
        "Brake cooling ducts",
        "Track brake pads and fluid",
        "Bucket seat and harness"
      ],
      "timeline": [
        {
          "id": "z34-b1",
          "date": "2026-04-02",
          "title": "CSC delete and clutch",
          "category": "Engine"
        },
        {
          "id": "z34-b2",
          "date": "2026-05-29",
          "title": "Oil cooler",
          "category": "Engine"
        },
        {
          "id": "z34-b3",
          "date": "2026-07-31",
          "title": "Brake ducts, pads, and fluid",
          "category": "Brakes"
        },
        {
          "id": "z34-b4",
          "date": "2026-10-10",
          "title": "Bucket seat and harness",
          "category": "Interior"
        }
      ]
    }
  },
  {
    "id": "t-z34-engine",
    "title": "VQ37VHR intake and exhaust: best first mods for sound and response?",
    "body": "I want a deeper sound and slightly sharper throttle on my 370Z without losing reliability. What did you start with?",
    "authorId": "u-vq37",
    "generationId": "z34",
    "categoryId": "engine",
    "type": "discussion",
    "tags": [
      "VQ37VHR",
      "intake",
      "exhaust"
    ],
    "createdAt": "2026-10-18T14:00:00.000Z",
    "updatedAt": "2026-10-19T18:14:00.000Z",
    "viewCount": 2301,
    "replyCount": 3,
    "helpfulCount": 34
  },
  {
    "id": "t-z34-chassis",
    "title": "370Z Brembo brake pad choices for street and occasional track",
    "body": "My 370Z Sport has the Akebono brakes. I want pads that work on the street and handle a few track days. What do you use?",
    "authorId": "u-vq37",
    "generationId": "z34",
    "categoryId": "chassis",
    "type": "discussion",
    "tags": [
      "brakes",
      "pads",
      "Akebono",
      "track"
    ],
    "createdAt": "2026-11-02T18:00:00.000Z",
    "updatedAt": "2026-11-03T22:14:00.000Z",
    "viewCount": 2438,
    "replyCount": 3,
    "helpfulCount": 41
  },
  {
    "id": "t-z34-maintenance",
    "title": "Solved: 370Z clutch pedal stays on the floor",
    "body": "My manual 370Z clutch pedal went soft and then stayed on the floor. There is fluid near the bell housing. Is this the CSC?",
    "authorId": "u-vq37",
    "generationId": "z34",
    "categoryId": "maintenance",
    "type": "question",
    "tags": [
      "CSC",
      "clutch",
      "pedal"
    ],
    "createdAt": "2026-11-17T22:00:00.000Z",
    "updatedAt": "2026-11-19T02:14:00.000Z",
    "viewCount": 2575,
    "replyCount": 3,
    "helpfulCount": 8,
    "isSolved": true,
    "solutionPostId": "p-z34-maintenance-1"
  },
  {
    "id": "t-z34-marketplace",
    "title": "WTB: 370Z NISMO wheels, set of 4",
    "body": "Looking for a set of genuine 370Z NISMO wheels, 19 inch. Prefer no curb rash. Will travel within Quebec.",
    "authorId": "u-vq37",
    "generationId": "z34",
    "categoryId": "marketplace",
    "type": "wtb",
    "tags": [
      "WTB",
      "NISMO",
      "wheels",
      "19 inch"
    ],
    "photos": [
      {
        "id": "t-z34-marketplace-ph1",
        "alt": "370Z NISMO wheels, set of 4",
        "placeholderHue": 270
      }
    ],
    "createdAt": "2026-12-07T17:00:00.000Z",
    "updatedAt": "2026-12-08T21:14:00.000Z",
    "viewCount": 312,
    "replyCount": 3,
    "helpfulCount": 15,
    "marketplace": {
      "listingType": "WTB",
      "price": 1400,
      "currency": "CAD",
      "location": "Quebec City, QC",
      "condition": "Good",
      "fits": [
        "z34"
      ],
      "status": "available"
    }
  },
  {
    "id": "t-rz34-diy",
    "title": "DIY: RZ34 downpipe and heat exchanger install basics",
    "body": "Downpipes and a larger heat exchanger are popular first upgrades on the VR30DDTT. This guide covers planning, removal, and install basics. Check local emissions rules before you change emissions equipment.",
    "authorId": "u-vr30",
    "generationId": "rz34",
    "categoryId": "diy",
    "type": "diy",
    "tags": [
      "downpipe",
      "heat exchanger",
      "VR30DDTT",
      "tune"
    ],
    "photos": [
      {
        "id": "t-rz34-diy-ph1",
        "alt": "RZ34 downpipe and heat exchanger install basics",
        "placeholderHue": 0
      }
    ],
    "createdAt": "2026-12-22T21:00:00.000Z",
    "updatedAt": "2026-12-24T01:14:00.000Z",
    "viewCount": 449,
    "replyCount": 3,
    "helpfulCount": 22,
    "diy": {
      "difficulty": "Moderate",
      "timeEstimate": "4–6 hours",
      "tools": [
        "Metric socket set",
        "Torque wrench",
        "Oxygen sensor socket",
        "Penetrating oil",
        "Coolant drain pan",
        "Jack and jack stands"
      ],
      "parts": [
        "Downpipes with correct sensor bungs",
        "Gaskets and hardware",
        "Heat exchanger",
        "Coolant",
        "Anti-seize"
      ],
      "steps": [
        {
          "n": 1,
          "title": "Prepare",
          "body": "Let the car cool fully. Raise it safely. Spray the exhaust fasteners with penetrating oil the night before."
        },
        {
          "n": 2,
          "title": "Remove the factory downpipes",
          "body": "Unplug and remove the oxygen sensors with an oxygen sensor socket. Unbolt the downpipes from the turbos and the mid-pipe.",
          "torqueSpecs": [
            {
              "fastener": "Oxygen sensors",
              "value": "See service manual"
            },
            {
              "fastener": "Downpipe to turbo nuts",
              "value": "See service manual"
            }
          ],
          "tip": "Move oxygen sensors to the new downpipes carefully. Do not drop them."
        },
        {
          "n": 3,
          "title": "Fit the new downpipes",
          "body": "Use new gaskets. Start all fasteners by hand before you tighten any of them, then torque evenly."
        },
        {
          "n": 4,
          "title": "Replace the heat exchanger",
          "body": "Drain the cooling circuit for the charge cooler as the kit instructions describe. Swap the heat exchanger, refill, and bleed air from the system."
        },
        {
          "n": 5,
          "title": "Check and tune",
          "body": "Start the car, check for exhaust and coolant leaks, and check coolant level after a drive. If the downpipes need a tune, use a reputable tuner.",
          "tip": "Watch intake temperatures on a hot day before and after to see the heat exchanger benefit."
        }
      ]
    }
  },
  {
    "id": "t-rz34-builds",
    "title": "Build journal: 2024 Nissan Z Performance, bolt-on twin turbo build",
    "body": "Starting with bolt-ons and a tune, and keeping the car reliable for daily driving.",
    "authorId": "u-vr30",
    "generationId": "rz34",
    "categoryId": "builds",
    "type": "build",
    "tags": [
      "VR30DDTT",
      "bolt-ons",
      "tune"
    ],
    "photos": [
      {
        "id": "t-rz34-builds-ph1",
        "alt": "2024 Nissan Z Performance front three-quarter view",
        "placeholderHue": 0
      },
      {
        "id": "t-rz34-builds-ph2",
        "alt": "2024 Nissan Z Performance engine bay",
        "placeholderHue": 12
      },
      {
        "id": "t-rz34-builds-ph3",
        "alt": "2024 Nissan Z Performance wheels",
        "placeholderHue": 24
      }
    ],
    "createdAt": "2026-07-12T16:00:00.000Z",
    "updatedAt": "2026-07-13T20:14:00.000Z",
    "viewCount": 586,
    "replyCount": 3,
    "helpfulCount": 29,
    "build": {
      "vehicleLabel": "2024 Nissan Z Performance",
      "power": "452 whp on a dyno",
      "keyMods": [
        "Downpipes",
        "Heat exchanger",
        "Cold air intakes",
        "ECU tune",
        "Lowering springs"
      ],
      "timeline": [
        {
          "id": "rz34-b1",
          "date": "2026-05-16",
          "title": "Intakes and heat exchanger",
          "category": "Engine"
        },
        {
          "id": "rz34-b2",
          "date": "2026-07-12",
          "title": "Downpipes",
          "category": "Engine"
        },
        {
          "id": "rz34-b3",
          "date": "2026-08-20",
          "title": "ECU tune",
          "detail": "452 whp.",
          "category": "Engine"
        },
        {
          "id": "rz34-b4",
          "date": "2026-11-08",
          "title": "Lowering springs and alignment",
          "category": "Suspension"
        }
      ]
    }
  },
  {
    "id": "t-rz34-engine",
    "title": "2027 manual NISMO discussion: what do we know and what do you hope for?",
    "body": "There is talk about a manual option for the NISMO Z. Share what you have read and what you hope Nissan does. Please mark rumors as rumors.",
    "authorId": "u-nismo",
    "generationId": "rz34",
    "categoryId": "engine",
    "type": "discussion",
    "tags": [
      "NISMO",
      "manual",
      "2027",
      "discussion"
    ],
    "createdAt": "2026-07-27T20:00:00.000Z",
    "updatedAt": "2026-07-29T00:14:00.000Z",
    "viewCount": 723,
    "replyCount": 3,
    "helpfulCount": 36
  },
  {
    "id": "t-rz34-chassis",
    "title": "RZ34 lowering springs vs coilovers: ride quality and alignment",
    "body": "I want a small drop on my Z Performance. Are lowering springs enough, or should I go straight to coilovers?",
    "authorId": "u-vr30",
    "generationId": "rz34",
    "categoryId": "chassis",
    "type": "discussion",
    "tags": [
      "lowering springs",
      "coilovers",
      "alignment"
    ],
    "createdAt": "2026-12-05T18:00:00.000Z",
    "updatedAt": "2026-12-06T22:14:00.000Z",
    "viewCount": 860,
    "replyCount": 3,
    "helpfulCount": 3
  },
  {
    "id": "t-rz34-maintenance",
    "title": "RZ34 infotainment screen freezes sometimes: anyone else?",
    "body": "My Z screen froze twice this month and came back after restarting the car. Software is up to date as far as I know. Any fixes?",
    "authorId": "u-vr30",
    "generationId": "rz34",
    "categoryId": "maintenance",
    "type": "question",
    "tags": [
      "infotainment",
      "electronics",
      "software"
    ],
    "createdAt": "2026-06-30T22:00:00.000Z",
    "updatedAt": "2026-07-02T02:14:00.000Z",
    "viewCount": 997,
    "replyCount": 3,
    "helpfulCount": 10
  },
  {
    "id": "t-rz34-marketplace",
    "title": "FS: RZ34 NISMO cat-back exhaust, like new",
    "body": "Genuine NISMO cat-back exhaust for the RZ34. Used for one summer, no damage. Includes hardware.",
    "authorId": "u-nismo",
    "generationId": "rz34",
    "categoryId": "marketplace",
    "type": "fs",
    "tags": [
      "FS",
      "NISMO",
      "exhaust"
    ],
    "photos": [
      {
        "id": "t-rz34-marketplace-ph1",
        "alt": "RZ34 NISMO cat-back exhaust, like new",
        "placeholderHue": 0
      }
    ],
    "createdAt": "2026-07-15T17:00:00.000Z",
    "updatedAt": "2026-07-16T21:14:00.000Z",
    "viewCount": 1134,
    "replyCount": 3,
    "helpfulCount": 17,
    "marketplace": {
      "listingType": "FS",
      "price": 1800,
      "currency": "USD",
      "location": "Portland, OR",
      "condition": "Like New",
      "fits": [
        "rz34"
      ],
      "status": "sold"
    }
  }
];
