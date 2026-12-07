export const rooms = [
    { id: '103', label: 'Room 103' },
    { id: '105', label: 'Room 105' },
    { id: '115', label: 'Room 115' },
    { id: '111', label: 'Room 111' },
    { id: '113', label: 'Room 113' },
    { id: '002', label: 'Engineering Room (002)' },
    { id: 'cafe', label: 'Cafeteria' },
]

export const schedule = [
    {
        time: '11:00 AM – 12:00 PM',
        sessions: {
            cafe: {
                id: 'devenvironment',
                title: 'Creating a Dev Environment',
                presenters: 'Elliot',
                logo: 'devenv',
            },
        },
    },
    {
        time: '1:00 – 2:00 PM',
        sessions: {
            103: { id: 'java', title: 'Java', presenters: 'John Giesey, Josh', logo: 'java' },
            105: { id: 'python', title: 'Python', presenters: 'Matthias, Micah', logo: 'python' },
            115: {
                id: 'photoshop-affinity',
                title: 'Photoshop / Affinity',
                presenters: 'Siena, Bella',
                photo: '/images/workshops/photoshop-affinity.jpg',
                description: 'Explore how to edit and combine images in Photoshop or Affinity. See how layers and selections let you change one part of an image while keeping the rest intact. Use those techniques to clean up a photo, make a composite, or prepare graphics for your project.',
            },
        },
    },
    {
        time: '2:15 – 3:15 PM',
        sessions: {
            103: { id: 'graphics', title: 'Java Graphics', presenters: 'John Giesey, Josh', logo: 'graphics' },
            105: { id: 'html', title: 'HTML / CSS / JS', presenters: 'Mattie', logo: 'html' },
            115: {
                id: 'graphic-design',
                title: 'Graphic Design',
                presenters: 'Siena, Astrid',
                photo: '/images/workshops/graphic-design.jpg',
                description: 'Learn how design choices guide what people notice first. Explore how color, type, spacing, and alignment make a message easier to understand. Apply those ideas to what you’re making, whether it’s a project poster, a pitch slide, or an app screen.',
            },
            '002': { id: 'circuits', title: 'Engineering: Circuits', presenters: 'Nate, Matthias', logo: 'circuits' },
        },
    },
    {
        time: '5:00 – 6:00 PM',
        sessions: {
            111: {
                id: '3d-modeling',
                title: '3D Modeling',
                presenters: 'Chris',
                photo: '/images/workshops/3d-modeling.jpg',
                description: 'Learn how to turn an idea into an object you can view from every angle. Start with basic shapes and see how changing their size, position, and orientation builds up a more detailed model. These skills can help you design a game asset or visualize a prototype.',
            },
            113: { id: 'aiml', title: 'AI / ML', presenters: 'Alani, Yohanna', logo: 'aiml' },
            '002': { id: 'robots', title: 'Engineering: Robotics', presenters: 'Nate, Matthias', logo: 'robots' },
        },
    },
    {
        time: '7:00 – 8:00 PM',
        sessions: {
            103: {
                id: 'quiet-hacking',
                title: 'Quiet Hacking',
                presenters: 'Adult Moderator',
                photo: '/images/workshops/quiet-hacking.jpg',
                description: 'Use this supervised quiet space to work on your hackathon project at your own pace. It’s a good spot to debug a stubborn issue, work on your demo, or take some time to focus before heading back to the main event.',
            },
            105: {
                id: 'mlh-github-help',
                title: 'MLH GitHub Help',
                presenters: 'MLH',
                photo: '/images/workshops/mlh-github-help.jpg',
                description: 'Bring your Git or GitHub questions to MLH. Get help setting up a repository, saving and sharing changes, or working in the same project with teammates. If you’re stuck on a specific error, bring the message and the steps you took so you can work through it together.',
            },
            115: {
                id: 'video-editing',
                title: 'Video Editing',
                presenters: 'Siena, Bella, Maeve',
                photo: '/images/workshops/video-editing.jpg',
                description: 'Turn raw footage into a video that’s easy to follow. Learn how to choose your strongest clips, trim what slows them down, and arrange them on a timeline. See how audio and titles can help viewers follow a project demo or presentation.',
            },
            111: { id: 'hardware', title: 'Hardware', presenters: 'Davis, Matthias', logo: 'hardware' },
            113: {
                id: 'game-design',
                title: 'Game Design',
                presenters: 'Elliot',
                photo: '/images/workshops/game-design.jpg',
                description: 'Start with what you want the player to do and build the game around that experience. Explore how rules, feedback, and difficulty affect whether a game feels clear and fun. Learn what to watch for when someone tries a prototype for the first time.',
            },
        },
    },
]

export const workshops = schedule.flatMap(({ sessions }) =>
    rooms.map(({ id }) => sessions[id]).filter(Boolean)
)

export const workshopsById = Object.fromEntries(workshops.map(workshop => [workshop.id, workshop]))
