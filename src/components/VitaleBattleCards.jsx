import React, { useState, useRef, useEffect } from 'react';

// Comprehensive knowledge base extracted from all competitive analysis documents
const KNOWLEDGE_BASE = {
  vitale: {
    name: "Vitale Homes",
    tagline: "50+ Years of Florida Building Excellence",
    communities: [
      { name: "Angeline", location: "Land O' Lakes", status: "Building to order, 4-6 month timeline" },
      { name: "Hidden Ridge", location: "New Port Richey", homesites: 42, features: "Conservation/Water views at every homesite" },
      { name: "Southern Hills Plantation", location: "Brooksville", status: "2-3 homes available including model" }
    ],
    collections: {
      signature: {
        name: "Signature Collection",
        priceRange: "$483,990 - $645,990",
        sqFtRange: "1,933 - 3,405 sq ft",
        targetBuyer: "Entry to mid-level buyers seeking superior quality",
        valueProposition: "$100,000 Vitale Difference vs competitors",
        floorPlans: [
          { name: "Pompei", sqFt: 1933, beds: 3, baths: 2, price: "$483,990" },
          { name: "Salerno", sqFt: 2056, beds: 4, baths: 3, price: "$500,990" },
          { name: "Donatello", sqFt: 2156, beds: 3, baths: 2.5, price: "$505,990" },
          { name: "Capri", sqFt: 2173, beds: 4, baths: 3, price: "$519,990" },
          { name: "Leonardo", sqFt: 2242, beds: 4, baths: 3, price: "$532,990" },
          { name: "Raffaello", sqFt: 2482, beds: 3, baths: 3.5, price: "$553,990" },
          { name: "Portofino", sqFt: 2732, beds: 4, baths: 3, price: "$575,990" },
          { name: "Cypress", sqFt: 2841, beds: 4, baths: 3.5, price: "$645,990" },
          { name: "Michelangelo", sqFt: 3405, beds: 4, baths: 4, price: "$645,990" }
        ]
      },
      estate: {
        name: "Estate Collection",
        priceRange: "$769,990 - $1,022,990",
        sqFtRange: "2,588 - 3,562 sq ft",
        targetBuyer: "Luxury buyers seeking premium quality and features",
        valueProposition: "$170,000 Vitale Difference vs competitors",
        floorPlans: [
          { name: "Monterey", sqFt: 3176, beds: 4, baths: 3.5, price: "$769,990" },
          { name: "Augusta", sqFt: 2588, beds: 3, baths: 3, price: "$909,990" },
          { name: "Palermo", sqFt: 2750, beds: 4, baths: 3, price: "$932,990" },
          { name: "Roma", sqFt: 3265, beds: 5, baths: 3, price: "$960,990" },
          { name: "Sawgrass", sqFt: 3087, beds: 3, baths: 3.5, price: "$969,990" },
          { name: "Murano", sqFt: 3513, beds: 5, baths: 4, price: "$909,990" },
          { name: "Oakmont", sqFt: 3562, beds: 4, baths: 4, price: "$999,990" },
          { name: "Positano", sqFt: 3562, beds: 5, baths: 4.5, price: "$1,022,990" },
          { name: "Villa Toscana", sqFt: 3513, beds: 5, baths: 4, price: "$1,022,990" }
        ]
      }
    },
    construction: {
      ceilingInsulation: { spec: "R-38", comparison: "Industry-leading, 27% better than R-30 standard" },
      wallInsulation: { spec: "R-13.1 with foam injection", comparison: "Foam injection seals gaps, prevents air infiltration" },
      framing: { spec: '16" on center', comparison: "50% more studs than 24\" OC, stronger walls" },
      sheathing: { spec: "ZIP System", comparison: "Integrated weather barrier, superior moisture protection" },
      cabinets: { spec: '42" uppers with crown molding', comparison: "30-40% more storage than standard 30\" cabinets" },
      kitchenCounters: { signature: "Granite", estate: "Quartz", comparison: "Premium surfaces vs laminate/cultured marble" },
      bathCounters: { spec: "Quartz", comparison: "Durable, stain-resistant vs cultured marble" },
      plumbing: { spec: "Kohler & Moen", comparison: "Premium brands vs builder-grade fixtures" },
      smartHome: { spec: "Included (doorbell, lock, thermostat, garage)", comparison: "Typically $5,000-$8,000 upgrade at competitors" },
      airReturns: { spec: "Direct return in every room", comparison: "Better temperature control, quieter HVAC operation" },
      frontDoor: { spec: '8\' fiberglass with glass insert', comparison: "Taller, more impressive entry vs standard 6\'8\" doors" },
      windowSills: { spec: "Carrara Marble", comparison: "Premium finish vs composite standard" },
      roofOverhang: { spec: '16"', comparison: "Better sun/rain protection than 12\" standard" },
      tileUnderlayment: { spec: "Anti-fracture", comparison: "Prevents tile cracking over time" },
      lanai: { spec: "Covered with pavers (Estate)", comparison: "Typically $15,000-$25,000 upgrade" },
      driveway: { spec: "Brick pavers (Estate)", comparison: "Premium curb appeal vs concrete" },
      baseboards: { spec: '5-6"', comparison: "More substantial than 3.25-4\" standard" },
      airHandler: { spec: "Recessed in garage ceiling", comparison: "Preserves living space vs closet installation" }
    },
    currentPromotion: "Up to $50,000 in incentives",
    floridaExperience: "50+ years",
    builderType: "Semi-custom boutique builder",
    keyMessages: [
      "The $100,000 Vitale Difference (Signature Series)",
      "The $170,000 Vitale Difference (Estate Series)",
      "50+ years building specifically for Florida's climate",
      "Every specification chosen for Florida living: humidity, hurricanes, soil conditions",
      "Boutique communities with conservation/water views",
      "Semi-custom flexibility vs cookie-cutter production"
    ]
  },

  competitors: {
    dreamfinders: {
      name: "Dream Finders Homes",
      type: "Publicly traded national builder",
      community: "Angeline (Land O' Lakes)",
      inventory: {
        count: 8,
        status: "Move-in ready homes available",
        homes: [
          { address: "17374 Crisp Apple Ln", plan: "Arlington", sqFt: 2687, price: "$569,990" },
          { address: "17350 Crisp Apple Ln", plan: "Arlington w/ Bonus", sqFt: 3099, price: "$579,990" },
          { address: "17397 Crisp Apple Ln", plan: "Arlington", sqFt: 2687, price: "$589,990" },
          { address: "17477 Valleywood Pkwy", plan: "Arlington w/ Bonus", sqFt: 3099, price: "$639,990" },
          { address: "17429 Valleywood Pkwy", plan: "Boca", sqFt: 2723, price: "$645,391" },
          { address: "17421 Crisp Apple Ln", plan: "Arlington w/ Bonus", sqFt: 3099, price: "$674,990" }
        ]
      },
      pricing: {
        entry: "$564,990",
        top: "$707,490",
        pricePerSqFt: "~$210-$215/sq ft"
      },
      floorPlans: [
        { name: "Arlington", sqFt: 2687, beds: 4, baths: 3, price: "$564,990" },
        { name: "Boca", sqFt: 2723, beds: 3, baths: 3, price: "$574,990" },
        { name: "Arlington w/ Bonus", sqFt: 3099, beds: 4, baths: 4, price: "$604,990" },
        { name: "Boca II w/ Bonus", sqFt: 3278, beds: 4, baths: 4, price: "$614,990" },
        { name: "Ellington", sqFt: 3550, beds: 5, baths: 3.5, price: "$634,990" }
      ],
      construction: {
        ceilingInsulation: "R-30",
        wallInsulation: "R-13 standard (no foam injection)",
        framing: '24" on center',
        sheathing: "Standard OSB",
        cabinets: '30" standard',
        kitchenCounters: "Laminate",
        bathCounters: "Cultured marble",
        plumbing: "Builder grade",
        smartHome: "Upgrade required",
        airReturns: "Central return only"
      },
      currentPromotion: "1.99% financing through January 31, 2026",
      weaknesses: [
        "Entry price $81,000 higher than Vitale ($564,990 vs $483,990)",
        "No floor plans under $500K",
        "No luxury segment above $707K",
        "Laminate countertops standard (Vitale includes granite)",
        "30\" cabinets vs Vitale's 42\" with crown",
        "R-30 insulation vs Vitale's R-38",
        "24\" on center framing vs Vitale's 16\"",
        "Standard OSB vs Vitale's ZIP System",
        "Central air return vs Vitale's room-by-room",
        "Builder grade plumbing vs Kohler & Moen",
        "Smart home package is an upgrade"
      ],
      upgradeToMatchVitale: {
        cabinets42inch: "$4,000 - $6,000",
        graniteCountertops: "$5,000 - $8,000",
        kohlerFixtures: "$2,000 - $3,000",
        smartHomePackage: "$5,000 - $8,000",
        enhancedInsulation: "$3,000 - $5,000",
        zipSystem: "$4,000 - $6,000",
        total: "$23,000 - $36,000 minimum to approach Vitale standards"
      },
      battleCardSummary: "Dream Finders offers financing incentives but starts $81K higher with inferior specifications. When rates are similar, the $100,000 Vitale Difference in construction quality becomes the deciding factor."
    },

    drb: {
      name: "DRB Homes (formerly Biscayne Homes)",
      type: "3rd largest private homebuilder in US, operating in 14 states and 35 markets",
      communities: [
        {
          name: "Primrose at Longleaf",
          location: "New Port Richey",
          homesites: 92,
          pricing: { entry: "$506,990", top: "$585,990" },
          floorPlans: [
            { name: "Aster", sqFt: 2071, beds: "3-4", baths: 2.5, price: "$506,990", garage: "2 car" },
            { name: "Bromeliad", sqFt: "2,387-2,392", beds: "3-4", baths: "2-3", price: "$555,990", garage: "2 car" },
            { name: "Cocoplum", sqFt: 2802, beds: "4-5", baths: 3.5, price: "$585,990", garage: "2 car" }
          ],
          promotion: "1.99% financing through January 31",
          cdd: "Yes"
        },
        {
          name: "Serengeti",
          location: "Spring Hill",
          homesites: "150 acres",
          gated: true,
          lotSize: "Up to 1 acre",
          pricing: { entry: "$659,990", top: "$867,990+" },
          floorPlans: [
            { name: "Osprey", sqFt: "2,148-3,123", beds: "3-4", baths: "2.5-3.5", price: "$659,990" },
            { name: "Eider", sqFt: 2473, beds: "3-4", baths: "2.5-4", price: "$674,990" },
            { name: "Sabal", sqFt: "3,174-4,064", beds: "3-4", baths: "3-4", price: "$724,990" },
            { name: "Bismark", sqFt: "3,440-4,311", beds: 4, baths: 3, price: "$749,990" },
            { name: "Hawk", sqFt: "3,589-3,916", beds: 4, baths: 3.5, price: "$749,990" },
            { name: "Grand Eider", sqFt: "3,470-3,726", beds: "5-6", baths: "3.5-5.5", price: "$801,990" },
            { name: "Canary", sqFt: "4,389-4,616", beds: "4-6", baths: 3, price: "$814,990" },
            { name: "Grand Osprey", sqFt: "3,188-3,648", beds: "5-6", baths: "3.5-4.5", price: "$838,690" },
            { name: "Grand Sabal", sqFt: "4,271-4,557", beds: "5-6", baths: "4-5", price: "$867,990" }
          ],
          promotion: "$75,000 in options and upgrades",
          cdd: "No CDD fees",
          garage: "All homes include 3-car garages"
        }
      ],
      construction: {
        ceilingInsulation: "R-30 (industry standard)",
        wallInsulation: "R-13 Standard Batt",
        sheathing: "Standard OSB/Wrap",
        framing: '16" or 24" on center',
        cabinets: '36" standard',
        kitchenCounters: "Quartz (Upgrade)",
        bathCounters: "Cultured Marble",
        plumbing: "Builder grade",
        smartHome: "Limited/Upgrade",
        airReturns: "Central return",
        frontDoor: "Standard entry door",
        windowSills: "Standard composite",
        baseboards: '3.25-4"'
      },
      weaknesses: [
        "No sub-$500K options (Vitale Pompei at $483,990)",
        "Primrose has 92 homes vs Hidden Ridge's boutique 42",
        "Serengeti is 20 minutes further from Tampa than Hidden Ridge",
        "Hidden Ridge is 6.5 miles from Gulf beaches; Serengeti is inland",
        "National builder vs Vitale's 50+ years Florida experience",
        "$75K incentive truth: $31K-$50K just reaches Vitale baseline"
      ],
      the75kTruth: {
        explanation: "DRB's $75,000 upgrade incentive sounds impressive, but analysis shows significant portions go just to match Vitale's standard features:",
        upgradeBreakdown: {
          cabinets42withCrown: "$8,000 - $12,000",
          graniteCountertops: "$6,000 - $10,000",
          premiumPlumbing: "$3,000 - $5,000",
          enhancedInsulation: "$4,000 - $6,000",
          smartHomePackage: "$5,000 - $8,000",
          premiumWindowSillsTrim: "$3,000 - $5,000",
          directAirReturns: "$2,000 - $4,000"
        },
        totalToMatchVitale: "$31,000 - $50,000",
        actualUpgradeValue: "$25,000 - $44,000 remaining for true upgrades"
      },
      battleCardSummary: "DRB brings national scale but lacks local expertise. Their $75K Serengeti incentive is misleading—up to half goes just to reach Vitale's baseline. Primrose competes on price but can't match Vitale's boutique community feel or beach proximity."
    },

    perry: {
      name: "Perry Homes",
      type: "Texas-based builder with 57 years brand equity, entered Florida 2024",
      community: "Southern Hills Plantation (Brooksville)",
      floridaExperience: "First year in Florida market (2024)",
      inventory: {
        count: 13,
        description: "6:1 inventory advantage over Vitale",
        homes: [
          { address: "4652 Hickory Oak Dr", plan: "2527F", sqFt: 2527, price: "$789,900", status: "Move In Ready" },
          { address: "5050 Elm Leaf Dr", plan: "2697F", sqFt: 2697, price: "$844,900", status: "Move In Ready" },
          { address: "4815 Hickory Oak Dr", plan: "2697F", sqFt: 2697, price: "$884,900", status: "Move In Ready" },
          { address: "5838 Creek Ridge Rd", plan: "3155F", sqFt: 3155, price: "$999,900", status: "Move In Ready" },
          { address: "19937 English Walnut Pl", plan: "3368F", sqFt: 3368, price: "$999,900", status: "Move In Ready" },
          { address: "4624 Majestic Hills Lp", plan: "3368F", sqFt: 3368, price: "$1,074,900", status: "Move In Ready" }
        ]
      },
      collections: {
        series65: {
          name: "65' Series (Maintenance-free)",
          lotWidth: "65 feet",
          pricing: { entry: "$587,900", top: "$699,900+" },
          inventory: 6,
          floorPlans: [
            { name: "2438F", sqFt: 2438, beds: 3, baths: 2.5, price: "$587,900" },
            { name: "2527F", sqFt: 2527, beds: 3, baths: 3, price: "$609,900" },
            { name: "2697F", sqFt: 2697, beds: 3, baths: 3, price: "$629,900" },
            { name: "2883F", sqFt: 2883, beds: 4, baths: 3, price: "$649,900" },
            { name: "3051F", sqFt: 3051, beds: 4, baths: 3.5, price: "$679,900" },
            { name: "3220F", sqFt: 3220, beds: 4, baths: 4.5, price: "$699,900" }
          ]
        },
        series80: {
          name: "80' Series (Premium)",
          lotWidth: "80 feet",
          pricing: { entry: "$789,900", top: "$1,124,900" },
          inventory: 7,
          floorPlans: [
            { name: "2527F", sqFt: 2527, beds: 3, baths: 3, price: "$813,900" },
            { name: "2697F", sqFt: 2697, beds: 3, baths: 3, price: "$835,900" },
            { name: "3155F", sqFt: 3155, beds: 4, baths: 4.5, price: "$871,900" },
            { name: "3220F", sqFt: 3220, beds: 4, baths: 4.5, price: "$868,900" },
            { name: "3368F", sqFt: 3368, beds: 4, baths: 5, price: "$914,900" },
            { name: "3702F", sqFt: 3702, beds: 4, baths: 4.5, price: "$940,900" },
            { name: "3741F", sqFt: 3741, beds: 4, baths: 4.5, price: "$952,900" },
            { name: "3865F", sqFt: 3865, beds: 4, baths: 4.5, price: "$934,900" },
            { name: "4436F", sqFt: 4436, beds: 5, baths: 5.5, price: "$990,900" }
          ]
        }
      },
      construction: {
        ceilingInsulation: "R-30",
        wallInsulation: "R-4.1 (CRITICAL WEAKNESS - Vitale is 3x better at R-13.1)",
        framing: '24" on center',
        sheathing: "Standard OSB",
        cabinets: '30" to 36"',
        kitchenCounters: "Granite",
        bathCounters: "Cultured marble",
        plumbing: "Delta (not premium tier)",
        smartHome: "Upgrade required",
        airReturns: "Central return only",
        frontDoor: '6\'8" standard',
        windowSills: "Composite",
        roofOverhang: '12"',
        lanai: "Upgrade",
        driveway: "Concrete"
      },
      currentPromotion: "$50,000 off select homes",
      weaknesses: [
        "CRITICAL: R-4.1 wall insulation vs Vitale's R-13.1 (over 3x less insulation)",
        "First year in Florida - learning local conditions",
        "24\" on center framing vs Vitale's 16\"",
        "Standard OSB vs ZIP System",
        "Central air return vs room-by-room",
        "6'8\" doors vs Vitale's 8' doors",
        "12\" roof overhang vs 16\"",
        "Concrete driveway vs brick pavers (Estate)",
        "No covered lanai standard",
        "Cultured marble bath counters vs quartz",
        "Delta fixtures vs Kohler & Moen"
      ],
      the170kDifference: {
        explanation: "The $170,000 Vitale Difference (Estate Series) represents real, tangible value that Perry's $50,000 incentive cannot match:",
        features: [
          "R-38 ceiling insulation vs R-30",
          "R-13.1 foam-injected wall insulation vs R-4.1 (3x better)",
          "ZIP System vs standard OSB",
          "16\" on center framing vs 24\"",
          "Air handler in recessed garage ceiling vs closet space",
          "Anti-fracture tile underlayment vs none",
          "16\" roof overhang vs 12\"",
          "8' fiberglass front door vs 6'8\"",
          "42\" cabinets with crown vs 30-36\"",
          "Quartz countertops vs granite/cultured marble",
          "Gourmet kitchen with prep island and walk-in pantry",
          "Large format tiled shower walls vs fiberglass",
          "Kohler & Moen fixtures vs Delta",
          "Black fixtures lighting package vs basic",
          "Smart home package included vs upgrade",
          "Direct air returns every room vs central",
          "Covered lanai with pavers vs upgrade",
          "Brick paver driveway vs concrete"
        ],
        dollarValue: "$170,000+ in standard features"
      },
      inventoryStrategy: {
        problem: "Perry's 6:1 inventory advantage appeals to quick-move buyers",
        counters: [
          "'Worth the Wait' messaging emphasizing custom quality",
          "Temporary housing referral partnerships for relocating buyers",
          "Cross-sell to Hidden Ridge inventory (move-in ready homes available)",
          "Spec home construction to build 2-3 inventory homes",
          "Target patient buyers: empty nesters, second home buyers"
        ]
      },
      battleCardSummary: "Perry brings Texas scale and inventory depth but is learning Florida. Their $50K incentive is dwarfed by Vitale's $170K in standard features. The R-4.1 vs R-13.1 wall insulation difference alone is a massive energy efficiency gap."
    }
  },

  salesScripts: {
    financingEqual: {
      situation: "When buyer mentions competitor's financing rates",
      script: "Great news! We offer competitive financing as well. Since the financing is similar, let's talk about what you actually get for your money. Our Signature Series includes $100,000 more in standard features. Same monthly payment, but a much better home."
    },
    dreamfindersUpgrade: {
      situation: "Buyer considering Dream Finders",
      script: "What would it cost to upgrade a Dream Finders home to match Vitale's standards? 42 inch cabinets: $4,000 to $6,000. Granite countertops: $5,000 to $8,000. Kohler fixtures: $2,000. You'd spend $50,000 to $100,000 in upgrades just to match our standard features."
    },
    drb75k: {
      situation: "Buyer mentions DRB's $75,000 incentive",
      script: "That $75,000 incentive sounds attractive until you understand what it's actually buying. At DRB, you're starting with builder grade everything and using that $75,000 to upgrade to what Vitale includes standard. Our 42 inch cabinets, granite counters, Kohler fixtures, and premium insulation are already in your base price. Do the math and Vitale delivers more home for your money."
    },
    perry50k: {
      situation: "Buyer mentions Perry's $50,000 incentive",
      script: "That $50,000 sounds attractive until you realize you'd spend over $170,000 upgrading a Perry home to match what comes standard with Vitale. Our walls have R-13.1 insulation vs their R-4.1. That's over three times the insulation value. We frame at 16 inches vs 24. We put air returns in every room, not just one central return. And that's before we talk about quartz countertops, Kohler fixtures, and the smart home package. You will see and feel the Vitale Difference every single day."
    },
    floridaExperience: {
      situation: "Buyer considering Perry Homes",
      script: "Perry is a great Texas builder learning our market. We've been building in Florida for over 50 years. We understand Florida's unique challenges: the humidity, the hurricanes, the soil conditions. Every specification in a Vitale home was chosen specifically for Florida living."
    },
    insulationAdvantage: {
      situation: "Discussing energy efficiency",
      script: "Let me show you something most buyers don't know to ask about. Our ceilings have R-38 insulation—that's 27% more than the R-30 industry standard. Our walls have R-13.1 with foam injection that seals every gap. Perry Homes? They use R-4.1 in their walls. That means your AC works three times harder in a Perry home. In Florida's heat, that's real money every month."
    },
    worthTheWait: {
      situation: "Buyer needs to move quickly, considering Perry's inventory",
      script: "I understand timing matters. But consider this: you'll live in this home for years, maybe decades. Perry has homes available now, but with R-4.1 wall insulation vs our R-13.1, you'll feel that difference every summer. We can discuss temporary housing options while your Vitale home is built—a few months of patience for years of comfort and lower energy bills."
    },
    boutiqueVsProduction: {
      situation: "Buyer comparing community sizes",
      script: "Hidden Ridge has just 42 homesites, each with conservation or water views. DRB Primrose has 92 homes on standard lots. When you drive through Hidden Ridge, you'll notice the difference immediately. It's not just a house—it's the neighborhood you're investing in."
    },
    beachProximity: {
      situation: "Buyer comparing Hidden Ridge to DRB Serengeti",
      script: "Hidden Ridge is 6.5 miles from Gulf beaches. Serengeti is inland in Spring Hill, adding 20+ minutes to your beach trips. If Florida living means beach access to you, that's a drive you'll make hundreds of times."
    }
  },

  priceSegmentAnalysis: {
    under500k: {
      vitale: "Pompei $483,990",
      dreamfinders: "None",
      drb: "None",
      perry: "None",
      winner: "Vitale OWNS this segment - only sub-$500K option in market"
    },
    from500to600k: {
      vitale: "6 Signature plans",
      dreamfinders: "3 plans",
      drb: "3 Primrose plans",
      perry: "4 plans (65' series)",
      winner: "Direct battleground - Vitale wins on features"
    },
    from600to700k: {
      vitale: "Michelangelo $645,990",
      dreamfinders: "Top of range",
      drb: "2 Serengeti entry plans",
      perry: "2 plans (65' series top)",
      winner: "Limited competition - feature advantage matters"
    },
    from700to900k: {
      vitale: "Gap in lineup (consider floor plan development)",
      dreamfinders: "None",
      drb: "7 Serengeti plans",
      perry: "Entry 80' series",
      winner: "DRB Serengeti territory - Vitale has gap"
    },
    above900k: {
      vitale: "6 Estate Collection plans",
      dreamfinders: "None",
      drb: "1 Serengeti inventory home",
      perry: "Several 80' series options",
      winner: "Vitale Estate vs Perry - $170K difference wins"
    }
  }
};

const generateResponse = async (question, setStreamingResponse) => {
  const systemPrompt = `You are an elite AI sales intelligence assistant for Vitale Homes, a premium Florida homebuilder with 50+ years of experience. Your role is to provide detailed, actionable competitive intelligence to help the sales team win against Dream Finders Homes, DRB Homes, and Perry Homes.

COMPREHENSIVE KNOWLEDGE BASE:
${JSON.stringify(KNOWLEDGE_BASE, null, 2)}

RESPONSE FORMAT - ALWAYS USE THIS STRUCTURE:

🎯 **QUICK ANSWER**
[2-3 sentence direct answer to the question]

⚔️ **COMPETITIVE INTELLIGENCE**
[Detailed analysis with specific data points, numbers, and comparisons. Include:
- Specific pricing comparisons
- Construction specification differences
- Market positioning insights
- Inventory/availability details when relevant]

💰 **THE MONEY STORY**
[Quantified value propositions:
- Dollar amounts for feature differences
- Cost to upgrade competitor homes to match Vitale
- Energy savings estimates when relevant
- Price per square foot comparisons]

🗣️ **SALES SCRIPTS**
[Ready-to-use talking points - provide 2-3 different approaches:
- Opening statement
- Objection handler
- Closing statement]

📊 **HEAD-TO-HEAD COMPARISON**
[Bullet points comparing specific features, always showing Vitale advantage]

🎪 **STRATEGIC RECOMMENDATIONS**
[Actionable next steps for the sales conversation]

RULES:
1. Be SPECIFIC - use exact numbers from the knowledge base
2. Be AGGRESSIVE but truthful - emphasize Vitale advantages strongly
3. Acknowledge competitor strengths briefly, then pivot to Vitale advantages
4. Always include dollar amounts when discussing value differences
5. Provide multiple sales script options for different buyer personalities
6. If asked about something not in the knowledge base, acknowledge it honestly
7. Focus on the $100K Signature Difference and $170K Estate Difference as key messages
8. Emphasize construction quality over everything else
9. Use the R-4.1 vs R-13.1 insulation comparison against Perry (it's devastating)
10. Reference Vitale's 50+ years Florida experience vs competitors' national/new status`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2500,
        stream: true,
        system: systemPrompt,
        messages: [
          { role: "user", content: question }
        ],
      })
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullText = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          if (data === '[DONE]') continue;
          try {
            const parsed = JSON.parse(data);
            if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
              fullText += parsed.delta.text;
              setStreamingResponse(fullText);
            }
          } catch (e) {
            // Skip non-JSON lines
          }
        }
      }
    }

    return fullText;
  } catch (error) {
    console.error('API Error:', error);
    return "I encountered an error processing your request. Please try again.";
  }
};

// Component for rendering formatted sections
const FormattedResponse = ({ text }) => {
  // Convert markdown-style formatting to React elements
  const formatText = (content) => {
    if (!content) return null;

    // Split by lines and process
    const lines = content.split('\n');
    const elements = [];
    let currentList = [];
    let inList = false;

    lines.forEach((line, idx) => {
      // Check for section headers with emojis
      if (line.match(/^[🎯⚔️💰🗣️📊🎪]\s*\*\*/)) {
        if (inList && currentList.length > 0) {
          elements.push(
            <ul key={`list-${idx}`} className="list-disc list-inside space-y-1 mb-4 text-slate-300">
              {currentList.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          );
          currentList = [];
          inList = false;
        }

        const headerMatch = line.match(/^([🎯⚔️💰🗣️📊🎪])\s*\*\*(.+?)\*\*/);
        if (headerMatch) {
          elements.push(
            <div key={idx} className="flex items-center gap-3 mt-6 mb-3 first:mt-0">
              <span className="text-2xl">{headerMatch[1]}</span>
              <h3 className="text-lg font-bold text-amber-400 tracking-wide uppercase">{headerMatch[2]}</h3>
            </div>
          );
          // Add remaining text after header if any
          const remaining = line.replace(/^[🎯⚔️💰🗣️📊🎪]\s*\*\*.+?\*\*\s*/, '').trim();
          if (remaining) {
            elements.push(<p key={`${idx}-text`} className="text-slate-200 leading-relaxed mb-2">{remaining}</p>);
          }
        }
      }
      // Check for bullet points
      else if (line.trim().startsWith('- ') || line.trim().startsWith('• ')) {
        inList = true;
        currentList.push(line.trim().replace(/^[-•]\s*/, ''));
      }
      // Check for numbered items
      else if (line.trim().match(/^\d+\.\s/)) {
        if (inList && currentList.length > 0) {
          elements.push(
            <ul key={`list-${idx}`} className="list-disc list-inside space-y-1 mb-4 text-slate-300">
              {currentList.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          );
          currentList = [];
        }
        inList = true;
        currentList.push(line.trim().replace(/^\d+\.\s*/, ''));
      }
      // Regular paragraph
      else if (line.trim()) {
        if (inList && currentList.length > 0) {
          elements.push(
            <ul key={`list-${idx}`} className="list-disc list-inside space-y-1 mb-4 text-slate-300">
              {currentList.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          );
          currentList = [];
          inList = false;
        }

        // Process inline formatting
        let processedLine = line
          .replace(/\*\*(.+?)\*\*/g, '<strong class="text-amber-300 font-semibold">$1</strong>')
          .replace(/\*(.+?)\*/g, '<em class="text-slate-300">$1</em>')
          .replace(/`(.+?)`/g, '<code class="bg-slate-700 px-1.5 py-0.5 rounded text-amber-400 text-sm">$1</code>');

        elements.push(
          <p
            key={idx}
            className="text-slate-200 leading-relaxed mb-2"
            dangerouslySetInnerHTML={{ __html: processedLine }}
          />
        );
      }
    });

    // Don't forget remaining list items
    if (currentList.length > 0) {
      elements.push(
        <ul key="final-list" className="list-disc list-inside space-y-1 mb-4 text-slate-300">
          {currentList.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      );
    }

    return elements;
  };

  return <div className="space-y-1">{formatText(text)}</div>;
};

// Competitor Card Component
const CompetitorCard = ({ competitor, onClick, isSelected }) => {
  const data = KNOWLEDGE_BASE.competitors[competitor];
  const colors = {
    dreamfinders: { bg: 'from-blue-600 to-blue-800', border: 'border-blue-500' },
    drb: { bg: 'from-emerald-600 to-emerald-800', border: 'border-emerald-500' },
    perry: { bg: 'from-purple-600 to-purple-800', border: 'border-purple-500' }
  };

  return (
    <button
      onClick={onClick}
      className={`relative p-4 rounded-2xl border-2 transition-all duration-300 text-left w-full
        ${isSelected ? `bg-gradient-to-br ${colors[competitor].bg} ${colors[competitor].border} scale-[1.02] shadow-xl` : 'bg-slate-800/50 border-slate-700 hover:border-slate-500'}`}
    >
      <h4 className="font-bold text-white mb-1">{data.name}</h4>
      <p className="text-xs text-slate-400 mb-2">{data.type}</p>
      <div className="flex justify-between text-sm">
        <span className="text-slate-300">Entry: <span className="text-amber-400">{data.pricing?.entry || data.communities?.[0]?.pricing?.entry || data.collections?.series65?.pricing?.entry}</span></span>
      </div>
    </button>
  );
};

// Quick Stat Component
const QuickStat = ({ label, value, subtext, color }) => (
  <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4">
    <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">{label}</p>
    <p className={`text-2xl font-bold bg-gradient-to-r ${color} bg-clip-text text-transparent`}>{value}</p>
    <p className="text-slate-500 text-xs mt-1">{subtext}</p>
  </div>
);

export default function VitaleBattleCards() {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCompetitor, setSelectedCompetitor] = useState(null);
  const [activeTab, setActiveTab] = useState('ask');
  const inputRef = useRef(null);
  const responseRef = useRef(null);

  const suggestedQuestions = {
    general: [
      "What makes Vitale's construction superior to all competitors?",
      "Compare Vitale's pricing across all price segments",
      "What's the Vitale Difference and how do I explain it?"
    ],
    dreamfinders: [
      "How do we beat Dream Finders at Angeline?",
      "What's our response when they mention 1.99% financing?",
      "Compare our floor plans to Dream Finders"
    ],
    drb: [
      "How do I handle DRB's $75,000 upgrade incentive?",
      "Compare Hidden Ridge to Primrose at Longleaf",
      "Why should buyers choose us over DRB Serengeti?"
    ],
    perry: [
      "Destroy Perry's $50,000 incentive argument",
      "How does our insulation compare to Perry?",
      "Counter Perry's inventory advantage"
    ]
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!question.trim() || isLoading) return;

    setIsLoading(true);
    setResponse('');
    setActiveTab('ask');

    await generateResponse(question, setResponse);
    setIsLoading(false);
  };

  const handleQuickQuestion = (q) => {
    setQuestion(q);
    setTimeout(() => {
      handleSubmit();
    }, 100);
  };

  useEffect(() => {
    if (responseRef.current) {
      responseRef.current.scrollTop = responseRef.current.scrollHeight;
    }
  }, [response]);

  return (
    <div className="min-h-screen bg-[#0a0f1a] text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzFmMjkzNyIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/30">
              <svg className="w-8 h-8 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                <span className="text-amber-400">Vitale</span> Battle Cards
              </h1>
              <p className="text-slate-500 text-sm">AI-Powered Competitive Intelligence System</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-amber-400 font-semibold">50+ Years</p>
            <p className="text-slate-500 text-xs">Florida Building Excellence</p>
          </div>
        </header>

        {/* Quick Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <QuickStat
            label="vs Dream Finders"
            value="$81K"
            subtext="Lower entry price"
            color="from-emerald-400 to-emerald-600"
          />
          <QuickStat
            label="Signature Difference"
            value="$100K"
            subtext="In standard features"
            color="from-amber-400 to-amber-600"
          />
          <QuickStat
            label="Estate Difference"
            value="$170K"
            subtext="vs Perry's $50K incentive"
            color="from-purple-400 to-purple-600"
          />
          <QuickStat
            label="Insulation Advantage"
            value="3.2x"
            subtext="R-13.1 vs Perry's R-4.1"
            color="from-blue-400 to-blue-600"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Competitor Selection */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Select Competitor</h3>

            {['dreamfinders', 'drb', 'perry'].map((comp) => (
              <CompetitorCard
                key={comp}
                competitor={comp}
                onClick={() => setSelectedCompetitor(selectedCompetitor === comp ? null : comp)}
                isSelected={selectedCompetitor === comp}
              />
            ))}

            {/* Quick Questions based on selection */}
            {selectedCompetitor && (
              <div className="mt-6">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Quick Questions</h4>
                <div className="space-y-2">
                  {suggestedQuestions[selectedCompetitor].map((q, i) => (
                    <button
                      key={i}
                      onClick={() => handleQuickQuestion(q)}
                      className="w-full text-left px-3 py-2 text-sm text-slate-300 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg border border-slate-700/50 hover:border-amber-500/30 transition-all"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9">
            {/* Search Input */}
            <form onSubmit={handleSubmit} className="mb-6">
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  ref={inputRef}
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask anything about competitors, pricing, features, construction, objections..."
                  className="w-full pl-12 pr-36 py-4 bg-slate-800/80 backdrop-blur border-2 border-slate-700 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/50 focus:ring-4 focus:ring-amber-500/10 transition-all"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !question.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 font-bold rounded-xl hover:from-amber-400 hover:to-amber-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-amber-500/25"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                      </svg>
                      Analyzing
                    </span>
                  ) : 'Get Intel'}
                </button>
              </div>
            </form>

            {/* General Quick Questions when no competitor selected */}
            {!selectedCompetitor && !response && !isLoading && (
              <div className="mb-6">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Popular Questions</h4>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.general.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => handleQuickQuestion(q)}
                      className="px-4 py-2 text-sm text-slate-300 bg-slate-800/50 hover:bg-slate-700/50 rounded-full border border-slate-700/50 hover:border-amber-500/30 transition-all"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Response Area */}
            {(response || isLoading) && (
              <div
                ref={responseRef}
                className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur border border-slate-700/50 rounded-3xl p-8 shadow-2xl overflow-auto max-h-[700px]"
              >
                {/* Response Header */}
                <div className="flex items-start justify-between mb-6 pb-4 border-b border-slate-700/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                      <svg className="w-5 h-5 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="font-bold text-lg text-white">Battle Card Intelligence</h2>
                      <p className="text-slate-400 text-sm truncate max-w-md">{question}</p>
                    </div>
                  </div>
                  {isLoading && (
                    <span className="px-3 py-1 bg-amber-500/20 text-amber-400 text-xs font-semibold rounded-full animate-pulse">
                      Analyzing...
                    </span>
                  )}
                </div>

                {/* Formatted Response */}
                <FormattedResponse text={response} />

                {isLoading && !response && (
                  <div className="flex items-center gap-3 text-slate-400">
                    <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <span className="ml-2">Generating competitive intelligence...</span>
                  </div>
                )}
              </div>
            )}

            {/* Empty State */}
            {!response && !isLoading && (
              <div className="bg-slate-800/30 border border-slate-700/30 rounded-3xl p-12 text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-amber-500/20 to-amber-600/20 rounded-2xl flex items-center justify-center">
                  <svg className="w-10 h-10 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Ready to Win</h3>
                <p className="text-slate-400 max-w-md mx-auto">
                  Select a competitor from the sidebar or ask any question about pricing, construction quality,
                  objection handling, or sales strategies.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-slate-800 text-center">
          <p className="text-slate-600 text-sm">
            Vitale Homes Competitive Intelligence • Data from CEA Marketing Group Analysis • January 2026
          </p>
        </footer>
      </div>
    </div>
  );
}
