export const profile={
 name:'Luigi Ace Losa',
 nickname:'Ace',
 role:'Computer Science Student & Software Developer',
 availability:'Seeking a data engineering internship',
 contactPrompt:'Hiring data or software engineering interns?',
 focus:'Data Engineering & Software Development',
 summary:'I work with Python and SQL in my coursework. My projects range from collecting Spotify data with JavaScript to building a multiplayer game in C.',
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
   {title:'Ateneo de Naga University',detail:'BS Computer Science, in progress · Naga City, Philippines'}
 ]},
 {category:'Experience',entries:[
   {title:'Game Developer, Software Festival',year:2026,detail:'Worked with a team to build a game for a festival held as part of my coursework.'}
 ]}
]

export const projects=[
 {id:'gridlock',resumeOrder:3,name:'Gridlock',stack:'C / TCP sockets',slug:'Gridlock',caption:'Client–server topology',
  description:'Built a TCP server for a two-player terminal game in C. It tracks turns and sends the updated board to both players.'},
 {id:'image-composite',resumeOrder:2,name:'Image Composite',stack:'Python / OpenCV',slug:'Image-Composite-OpenCV',caption:'Composite analysis',
  description:'Used Python and OpenCV to compare 444 composite images with real photos and export color, lighting and edge measurements to CSV.'},
 {id:'spoti-scrape',resumeOrder:1,name:'Spoti-Scrape',stack:'JavaScript / Spotify API',slug:'Spoti-Scrape',caption:'Listening patterns',
  description:'Collected listening history from the Spotify API, saved it locally as JSON and grouped plays by hour and day of the week.'}
]
export const about={
 intro:'I study computer science at Ateneo de Naga University. I’m exploring data engineering with Python and SQL.',
 story:'I built Spoti-Scrape to see when I listen to music most. I also enjoy network programming and game development.',
 toolkit:[
   ['Data & analysis','Python, SQL, OpenCV'],
   ['Software & systems','C, C++, Linux, TCP sockets'],
   ['Web & games','TypeScript, JavaScript, Godot 4']
 ],
 skills:[
   ['Data','Python and SQL (coursework), Spotify API, JSON, CSV'],
   ['Languages','C, C++, JavaScript, TypeScript, GDScript'],
   ['Systems & networking','Linux, TCP sockets'],
   ['Games & imaging','Godot 4, OpenCV'],
   ['Web & tooling','HTML, CSS, Vite, Bun, Git'],
   ['Exploring','AI engineering through Python and SQL coursework']
 ]
}

