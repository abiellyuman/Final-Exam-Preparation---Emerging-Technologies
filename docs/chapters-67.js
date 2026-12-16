export const chapters67 = [
  {
    id: 6,
    title: 'Sensors & Navigation',
    description: 'See how an aircraft senses motion, estimates its position, and corrects drift.',
    intro: 'How does an aircraft know where it is when it cannot see the ground? It can start from a known position and use onboard sensors to estimate how it has moved. This chapter explains where those measurements come from and why combining them with other clues helps.',
    pages: 31,
    file: '1793929294453_Chp06_Sensor-and-Navigation.pdf',
    lessons: [
      {
        title: 'From motion to position',
        body: 'An inertial measurement unit (IMU) houses accelerometers and gyroscopes. In everyday terms, accelerometers feel changes in motion and gyroscopes measure how fast the aircraft turns. An inertial navigation system (INS) uses these readings and a known starting point to estimate orientation, velocity, and position. Small measurement errors accumulate as the estimate is updated, a problem called drift.',
        example: 'Imagine walking with your eyes closed while counting steps and turns. A small error in each step estimate can put you far from where you think you are.',
        pages: '4',
      },
      {
        title: 'How sensors turn motion into a signal',
        body: 'A basic mechanical accelerometer uses a small mass on a spring. As the housing accelerates, the mass shifts relative to the housing and the amount of shift reveals the acceleration. An optical gyroscope sends light in two directions around a loop and measures the difference that appears when it rotates. A MEMS gyroscope uses a tiny vibrating mass whose sideways motion reveals rotation.',
        example: 'When a bus pulls away, your body tends to lag behind. The small mass inside an accelerometer reacts in much the same way.',
        pages: '5–12',
      },
      {
        title: 'Using atoms to sense motion',
        body: 'An atom interferometer uses timed laser pulses to split the waves of free-falling atoms into two paths, redirect them, and bring them back together. Acceleration and rotation change the relative phase, or how far one wave is ahead of the other. The way the waves combine changes how many atoms are detected in each output state, giving a measurable clue about motion.',
        example: 'Picture two ripples meeting in a pond. Matching peaks reinforce each other, while a peak meeting a dip can cancel out. An atom interferometer reads a similar interference pattern.',
        pages: '13–17',
      },
      {
        title: 'Combining independent clues',
        body: 'Sensor fusion combines measurements and can give more weight to sensors that are reliable under current conditions. An IMU can estimate motion between camera images or laser scans, while cameras and LiDAR observe the surroundings. Terrain-relative navigation can compare observed features with a reference map to correct a position estimate.',
        example: 'An indoor inspection drone can use LiDAR scans to recognize nearby walls in dim light and use its IMU to track movement between scans.',
        pages: '25–26',
      },
    ],
    questions: [
      {
        question: 'Which sensor tells you how quickly the aircraft is rotating?',
        options: ['Accelerometer', 'Gyroscope', 'Reference map'],
        answer: 1,
        explanation: 'A gyroscope measures rotation rate. An accelerometer senses changes in linear motion and is used alongside the gyroscope in an IMU.',
      },
      {
        question: 'In the spring accelerometer model, what happens to the inferred acceleration if the measured displacement doubles and the spring and mass stay the same?',
        options: ['It doubles', 'It stays the same', 'It quadruples'],
        answer: 0,
        explanation: 'The slide gives aₓ = (k/m)x. With spring stiffness k and mass m fixed, acceleration is proportional to displacement x.',
      },
      {
        question: 'What does an atom interferometer read to detect a change in motion?',
        options: ['The time from a satellite', 'The size of the aircraft', 'A change in how the atom waves interfere'],
        answer: 2,
        explanation: 'Acceleration or rotation changes the phase between the two atom paths. When the paths recombine, that phase difference changes the measured output.',
      },
      {
        question: 'Why combine an IMU with an observation that matches a known map feature?',
        options: ['To remove the need for a starting estimate', 'To help correct accumulated position error', 'To make the gyroscope spin faster'],
        answer: 1,
        explanation: 'The map match gives the navigation system an external position clue and can correct drift in the estimate based on onboard motion sensors.',
      },
    ],
  },
  {
    id: 7,
    title: 'Flight Autonomy & Smart Systems',
    description: 'Follow the path from autopilot to decision-making aircraft and coordinated fleets.',
    intro: 'Holding altitude is one kind of automation. Choosing a safe way around a storm is a larger decision that can require sensing, planning, and checking alternatives. This chapter shows how those capabilities fit together and where human oversight matters.',
    pages: 28,
    file: '1794812327139_1_Chp07_Flight-Autonomy-Smart-System.pdf',
    lessons: [
      {
        title: 'From automatic tasks to autonomous goals',
        body: 'Automation can carry out a prescribed task such as holding altitude. Autonomy gives a system room to assess conditions and choose actions to meet a goal within its operating limits. AI can help with tasks such as recognizing an obstacle or selecting a route. The lecture adapts a driving automation scale to illustrate how responsibility can shift from hands-on control to supervision.',
        example: 'An altitude-hold system maintains the height set by a pilot. An aircraft given a destination may also be able to evaluate and choose an alternate route around bad weather.',
        pages: '3–6',
      },
      {
        title: 'Sense, plan, act, and check again',
        body: 'Sensors help the system estimate its own state and what is happening nearby. The autonomy layer uses that picture and the mission goal to select a plan. Guidance and flight controls turn that plan into aircraft motion. Fresh observations show whether the plan is working, while a human supervisor sets objectives and can intervene as needed.',
        example: 'A weather sensor reports heavy rain ahead, the planner finds another route, and the flight controls follow it while the system continues checking conditions.',
        pages: '8–9',
      },
      {
        title: 'How a policy learns from practice',
        body: 'In reinforcement learning, a policy is the strategy for choosing the next action. An agent tries actions in a simulator and uses rewards from repeated attempts to improve that strategy. A Markov decision process (MDP) represents states, actions, possible next states, and rewards. When the real state is only partly visible, a partially observable MDP (POMDP) models the uncertainty in what the agent can see.',
        example: 'A practice agent receives credit for making progress and staying within safety limits. The resulting policy still needs validation before any real-flight testing.',
        pages: '11–14',
      },
      {
        title: 'How aircraft coordinate as a fleet',
        body: 'A centralized fleet relies on one manager to coordinate assignments. A distributed fleet lets aircraft share information and cooperate directly. A hierarchical fleet coordinates broad goals through a manager and leaves local decisions to teams. Every design needs ways to share useful information, maintain separation, and recover when communications or aircraft fail.',
        example: 'A mapping fleet can share surveyed areas and reassign unfinished work when one aircraft has to return early to recharge.',
        pages: '15–19',
      },
    ],
    questions: [
      {
        question: 'Which action best illustrates autonomy within a mission?',
        options: ['Holding an altitude selected by the pilot', 'Recording weather readings every minute', 'Choosing a safe alternate route to the assigned destination'],
        answer: 2,
        explanation: 'The aircraft assesses a change, evaluates options, and chooses an action that still serves its objective within safety constraints.',
      },
      {
        question: 'What does the flight execution layer do after the planner chooses a route?',
        options: ['Turns the plan into aircraft motion', 'Sets the mission objective for the human supervisor', 'Trains the neural network on past flights'],
        answer: 0,
        explanation: 'Guidance, navigation, and flight control translate high-level decisions into aircraft motion.',
      },
      {
        question: 'Which model accounts for the fact that an aircraft may only have incomplete observations of its surroundings?',
        options: ['A centralized fleet', 'A partially observable Markov decision process', 'An altitude-hold autopilot'],
        answer: 1,
        explanation: 'A POMDP distinguishes what the aircraft observes from the full state of the world, which may be hidden or uncertain.',
      },
      {
        question: 'What is one main risk of relying on a single central fleet coordinator?',
        options: ['Aircraft immediately lose their ability to measure altitude', 'Each aircraft must decide every fleet-wide task alone', 'A failure at the coordinator can disrupt the whole fleet'],
        answer: 2,
        explanation: 'A central manager can coordinate the overall plan, but it can also be a single point of failure if assignments and decisions depend on it.',
      },
    ],
  },
];
