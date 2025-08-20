import image1 from "/public/pexels-timmossholder-5614516.jpg"
import image2 from "/public/pexels-djordje-petrovic-590080-2102416.jpg"
import image3 from "/public/pexels-kadiremir-31148083.jpg"

const categorys = [
  {
    image: image1,
    id: '1',
    title: "Illustration",
    decs: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio sint a vero omnis laboriosam atque debitis natus dolorum et libero porro, culpa nemo, possimus error illo fugit, incidunt ex architecto?",
    photos: [
      { id:'1-1' , main: 'Beautiful Landscape Illustration', paragraph: 'A hand-drawn landscape capturing the beauty of nature in vivid colors.', photo: '/pexels-meike-664865296-19895910.jpg' },
      { id:'1-2' , main: 'Character Concept Art', paragraph: 'A detailed illustration of a fantasy character with intricate armor design.', photo: '/pexels-steve-13312406.jpg' },
      { id:'1-3' , main: 'Children’s Book Art', paragraph: 'Playful and colorful illustrations created for a children’s storybook.', photo: '/pexels-vincent-pelletier-113252-908713.jpg' }
    ]
  },
  {
    image: image2,
    id: '2',
    title: "Websites",
    decs: "Crafting modern and responsive websites with engaging user experiences.",
    photos: [
      { id:'2-1' , main: 'Portfolio Website', paragraph: 'A clean and elegant portfolio site showcasing creative work.', photo: '/pexels-helen1-30591530.jpg' },
      { id:'2-2' , main: 'E-commerce Platform', paragraph: 'A fully functional e-commerce site with payment integration.', photo: '/pexels-pixabay-4158.jpg' },
      { id:'2-3' , main: 'Blog Website', paragraph: 'A blog platform with a modern UI and optimized performance.', photo: '/pexels-rdne-4921260.jpg' }
    ]
  },
  {
    image: image3,
    id: '3',
    title: "Applications",
    decs: "Designing and developing functional applications for mobile and desktop.",
    photos: [
      { id:'3-1' , main: 'Task Management App', paragraph: 'An intuitive app to help users track and complete their tasks efficiently.', photo: '/pexels-plann-2999237-4549414.jpg' },
      { id:'3-2' , main: 'Fitness Tracker', paragraph: 'A mobile app to monitor workouts, track calories, and set goals.', photo: '/pexels-shkrabaanthony-5816299.jpg' },
      { id:'3-3' , main: 'Recipe Finder', paragraph: 'An app to browse and save thousands of recipes from around the world.', photo: '/pexels-helen1-30591530.jpg' }
    ]
  }
];


export default categorys
