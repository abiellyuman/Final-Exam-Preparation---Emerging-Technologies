export const chapters89 = [
  {
    id: 8,
    title: 'Simulation & Digital Twins',
    description: 'Build a model, check it against reality, and keep it in sync with a real system.',
    intro: 'Engineers use simulations to try things safely before they fly. A simulation runs a model under chosen conditions so you can see what might happen. A digital twin uses updates from a particular real system to support forecasts and decisions about that system.',
    pages: 36,
    file: 'Chp08_Simulation and Digital Twins.pdf',
    lessons: [
      {
        title: 'Choose the right kind of realism',
        body: 'Fidelity means how faithfully a simulation reproduces the details that matter for its purpose. An airflow simulation needs to predict how air moves around the aircraft. A simulator for pilot training needs convincing cues and believable aircraft responses so the pilot can practice making decisions.',
        example: 'To test how a pilot responds to a warning, use a simulator where that pilot can see the warning, move the controls, and see the aircraft respond.',
        pages: '7–13',
      },
      {
        title: 'Check the calculation and check reality',
        body: 'Verification asks whether the model was implemented and solved correctly. Validation asks whether it represents reality well enough for its intended use. Flight tests, measurements, and known limits help engineers decide where the results are credible.',
        example: 'A simulation can calculate a trajectory correctly from its inputs and still give a bad answer when the sender uses pound-force seconds and the receiver expects newton-seconds. That unit mismatch contributed to the loss of the Mars Climate Orbiter.',
        pages: '14, 30',
      },
      {
        title: 'Move the simulation forward in small steps',
        body: 'A numerical solver turns equations into predictions. Forward Euler takes the current rate of change, multiplies it by the time step, and adds the result to the current state. In a changing system, a shorter step usually improves accuracy and requires more calculations to cover the same time interval. For many repeated runs, engineers can use a surrogate, a faster approximation trained on reference cases and tested on cases it has never seen.',
        example: 'Start at 10 m/s and accelerate at 2 m/s² for half a second. The speed increases by 1 m/s, giving 11 m/s at the next step.',
        pages: '15–17',
      },
      {
        title: 'Follow the data into a digital twin',
        body: 'A digital model may be updated manually. A digital shadow receives automatic updates from a real system, while a digital twin synchronizes with a specific asset and can support forecasts and decisions. A useful twin checks data freshness and uncertainty and makes predictions within conditions where the model has been validated.',
        example: 'An aircraft powertrain twin can use sensor readings to update its estimate of an internal condition and help engineers predict how it might develop.',
        pages: '24–28',
      },
    ],
    questions: [
      {
        question: 'A solver correctly implements its equations, but its predictions disagree with relevant flight-test measurements. Which check reveals the problem?',
        options: ['Verification', 'Validation', 'Data synchronization'],
        answer: 1,
        explanation: 'Validation compares predictions with real behavior for their intended use. Verification checks the implementation and solution of the equations.',
      },
      {
        question: 'An engine dashboard automatically receives and displays telemetry. Which term best fits this one-way data flow?',
        options: ['Digital shadow', 'Manually updated digital model', 'Human-in-the-loop simulator'],
        answer: 0,
        explanation: 'A digital shadow updates automatically from data flowing from the real asset into its virtual representation.',
      },
      {
        question: 'A simulated aircraft starts at 20 m/s. Using forward Euler with acceleration of 3 m/s² and a 2-second step, what is its next speed?',
        options: ['21.5 m/s', '23 m/s', '26 m/s'],
        answer: 2,
        explanation: 'The change is 3 m/s² × 2 s = 6 m/s. Add that to the initial 20 m/s.',
      },
      {
        question: 'Why does a pilot’s response time matter in an emergency flight simulation?',
        options: ['The aircraft moves while the pilot recognizes the problem and decides how to act', 'Response time determines which units the simulator uses', 'Response time determines how photorealistic the display looks'],
        answer: 0,
        explanation: 'Delay changes the aircraft state before the pilot acts. Assuming an immediate reaction can make a recovery look more achievable than it would be in realistic conditions.',
      },
    ],
  },
  {
    id: 9,
    title: 'Modern Air Traffic',
    description: 'Explore shared flight plans, efficient routes, and how airports connect.',
    intro: 'Think of flying as sharing a road network with limited lanes and parking spaces. Each flight has its own goals, and every flight has to share runways and airspace with others. Modern flight operations use better navigation and shared predictions to coordinate the whole system.',
    pages: 40,
    file: 'Chp09_ModernAirTraffic.pdf',
    lessons: [
      {
        title: 'Optimize the whole system',
        body: 'The best plan for one aircraft can make the runway busier for everyone else. Coordinating arrivals earlier lets aircraft absorb delay by adjusting speed on the way. In the lecture example, total delay across three aircraft is six minutes under either plan, with potentially lower fuel use and congestion from early coordination.',
        example: 'If three aircraft arrive close together, one may circle near the airport. Adjusting its en-route speed can spread out the arrivals before they reach the airport.',
        pages: '3–7',
      },
      {
        title: 'Plan a path and measure how closely it is followed',
        body: 'A flight plan has a route across the map, a climb and descent profile, and an arrival approach. Performance-based navigation specifies how closely aircraft must follow those paths and what functions they need. For an operation using RNAV 1 or RNP 1, the lateral total system error must stay within ±1 nautical mile for at least 95% of the flight time under that specification. RNP also requires the aircraft to monitor its navigation performance and alert the crew when required performance cannot be assured.',
        example: 'Path definition error comes from how the path was programmed, flight technical error from how it is flown, and navigation system error from how the aircraft estimates its position.',
        pages: '9–14',
      },
      {
        title: 'Share a flight path that includes time',
        body: 'A four-dimensional trajectory describes expected latitude, longitude, and altitude over time. Trajectory-Based Operations (TBO) lets aircraft operators and air traffic services coordinate using shared predictions and flight intentions. They can plan the order of arrivals or identify possible conflicts before the aircraft reach the same area.',
        example: 'Two aircraft may cross the same point at the same altitude. Comparing their expected crossing times helps controllers see whether those paths could bring the aircraft too close together.',
        pages: '15–18',
      },
      {
        title: 'Read the route map as a network',
        body: 'Represent airports as nodes and direct routes as edges, with optional weights for traffic volume. Degree counts how many direct connections an airport has. Betweenness measures how often the airport lies on shortest routes between other airports. These measures describe different roles in the same network.',
        example: 'The lecture’s network redesign cuts total flown distance by 14.9% while average shortest path length rises from 2.113 to 2.214 links, so saving distance can come with slightly more connections on average.',
        pages: '23–28',
      },
    ],
    questions: [
      {
        question: 'What does the fourth dimension in a 4D flight trajectory represent?',
        options: ['Heading', 'Speed', 'Time'],
        answer: 2,
        explanation: 'Latitude, longitude, and altitude give position. Time tells the network when the aircraft is expected there.',
      },
      {
        question: 'What capability distinguishes RNP from RNAV?',
        options: ['Onboard navigation performance monitoring and alerting', 'The ability to carry passengers', 'A requirement to fly only above oceans'],
        answer: 0,
        explanation: 'RNP requires onboard monitoring and alerting so the crew knows when the required navigation performance cannot be assured.',
      },
      {
        question: 'An airport has only a few direct connections, but many shortest routes between other airports pass through it. Which metric captures that role?',
        options: ['Degree', 'Betweenness', 'Navigation accuracy'],
        answer: 1,
        explanation: 'Betweenness measures an airport’s role as a bridge between other airports. Degree counts its own direct connections.',
      },
      {
        question: 'Why can coordinating arrivals en route make operations more efficient even when the total delay in minutes stays the same?',
        options: ['It increases the number of runways', 'It removes the need to separate aircraft', 'It can replace terminal holding with speed adjustments and reduce congestion'],
        answer: 2,
        explanation: 'Where aircraft absorb delay matters. Early speed adjustments can reduce how much circling is needed near the airport.',
      },
    ],
  },
];
