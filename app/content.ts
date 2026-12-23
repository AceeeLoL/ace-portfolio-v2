export const profile={
 name:'Luigi Ace Losa',
 role:'Software Developer & Computer Science Student',
 availability:'Open to internships',
 website:'https://acelosa.dev',
 email:'luigiaceazul.losa@gmail.com',
 github:'https://github.com/AceeeLoL',
 linkedin:'https://www.linkedin.com/in/luigi-ace-losa/'
}
export const records: {
 category:string
 entries:{title:string,detail:string,year?:number}[]
}[]=[
 {category:'Education',entries:[
   {title:'Ateneo de Naga University',detail:'BS Computer Science student in Naga City, Philippines.'}
 ]},
 {category:'Experience',entries:[
   {title:'Software Festival',year:2026,detail:'I worked as a game developer on a team for a course-related festival.'}
 ]}
]

export const projects=[
 {id:'gridlock',name:'Gridlock',stack:'C / TCP sockets',slug:'Gridlock',caption:'Client–server topology',
  description:'A two-player terminal game. A TCP server keeps both players’ moves in sync.'},
 {id:'image-composite',name:'Image Composite',stack:'Python / OpenCV',slug:'Image-Composite-OpenCV',caption:'Double exposure',
  description:'I used OpenCV to blend two images into one frame and adjust how much of each comes through.'},
 {id:'spoti-scrape',name:'Spoti-Scrape',stack:'JavaScript / Spotify API',slug:'Spoti-Scrape',caption:'Listening history',
  description:'I built Spoti-Scrape to save my Spotify listening history as local JSON and explore it offline.'}
]
export const about={
 intro:'I’m Luigi Ace Losa, a BS Computer Science student at Ateneo de Naga University in Naga City, Philippines.',
 story:'I like following a small detail all the way through a system. How does a move in one terminal show up on another screen? What happens to each pixel when two photos blend?',
 personal:'I’m also into music, art, and space. When I’m done coding, it’s usually games, anime, or one more chapter of manga.',
 skills:[
   ['Languages','C, C++, Python, SQL, GDScript, TypeScript'],
   ['Systems & networking','Linux, TCP sockets'],
   ['Games & imaging','Godot 4, OpenCV'],
   ['Web & tooling','HTML, CSS, Vite, Bun, Git'],
   ['Exploring','Data and AI engineering through Python and SQL coursework']
 ]
}

