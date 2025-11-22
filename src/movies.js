const films = [
  {
    title: "  batman ",
    description: " superhero  ",
    imageUrl:
      " https://www.google.com/url?sa=i&url=https%3A%2F%2Fencrypted-tbn0.gstatic.com%2Fimages%3Fq%3Dtbn%3AANd9GcSUOpwFVoR5xgrQX0AqB__TnzrmPtDbk9l30LJt78ih0wvfo-CW&psig=AOvVaw2yD5jm1xXCyAGfImXjVuKt&ust=1762871328125000&source=images&cd=vfe&opi=89978449&ved=0CBEQjRxqFwoTCNCwqM7l55ADFQAAAAAdAAAAABAE  ",
    rating: 10,
  },
  {
    title: " hunger games  ",
    description: "thriller   ",
    imageUrl:
      "https://fr.web.img6.acsta.net/pictures/14/12/05/17/25/453259.jpg ",
    rating: 10,
  },
  {
    title: "the fault in our stars   ",
    description: " sad  ",
    imageUrl:
      " https://upload.wikimedia.org/wikipedia/en/4/41/The_Fault_in_Our_Stars_%28Official_Film_Poster%29.png",
    rating: 10,
  },
  {
    title: "the nun   ",
    description: " never watched it  ",
    imageUrl:
      " https://cdn1.booknode.com/book_cover/1228/fall_for_me-1227889-264-432.webp",
    rating: 0,
  },
  {
    title: "  fall for me ",
    description: " romance  ",
    imageUrl:
      "https://i0.wp.com/abstractaf.in/wp-content/uploads/2025/08/Scene-from-Fall-for-Me.png?ssl=1",
    rating: 5,
  },
  {
    title: "Frankestein   ",
    description: "sounds thrilling   ",
    imageUrl:
      " https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgWJJ-M2WqWq7IfMHifDkU5E4engvE0YTdxw&s  ",
    rating: 5,
  },
  {
    title: " steve  ",
    description: "really ? that basic of name ?    ",
    imageUrl:
      " https://m.media-amazon.com/images/M/MV5BYmE4N2ZlNWQtMDRhNC00ZmYzLWI5ODMtODAzZjRiOTkxZGZhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg ",
    rating: 4,
  },

  {
    title: "Harry Potter and the Sorcerer’s Stone",
    description: "A boy discovers he is a wizard and attends Hogwarts School.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTe9l0hnaxYaWvtP5kdybxosz-wbTrx8fpQqA&s",
    rating: 5,
  },

  {
    title: "The Matrix",
    description: "A hacker discovers reality is a simulation.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/d/db/The_Matrix.png/250px-The_Matrix.png",
    rating: 5,
  },

  {
    title: "The Godfather",
    description:
      "The aging patriarch of a crime dynasty transfers control to his son.",
    imageUrl:
      "https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_.jpg",
    rating: 5,
  },

  {
    title: "The Dark Knight",
    description: "Batman faces his most formidable foe — the Joker.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg",
    rating: 5,
  },
  {
    title: "Avatar",
    description: "A marine on an alien planet torn between duty and freedom.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/d/d6/Avatar_%282009_film%29_poster.jpg",
    rating: 4,
  },

  {
    title: "Titanic",
    description: "A love story aboard the doomed RMS Titanic.",
    imageUrl: "https://i.ytimg.com/vi/rs9w5bgtJC8/maxresdefault.jpg",
    rating: 5,
  },

  {
    title: "Barbie",
    description: "Barbie and Ken journey from Barbieland to the real world.",
    imageUrl:
      "https://m.media-amazon.com/images/M/MV5BNGY0ZjA3MzAtYjIwOS00NTk5LThmMzEtNjI0MmU4MzQ1NmRiXkEyXkFqcGdeQWFybm8@._V1_.jpg",
    rating: 3,
  },

  {
    title: "Spider-Man: No Way Home",
    description: "Peter Parker faces villains from across the multiverse.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/0/00/Spider-Man_No_Way_Home_poster.jpg/250px-Spider-Man_No_Way_Home_poster.jpg",
    rating: 4,
  },

  {
    title: "The Lion King",
    description:
      "A young lion prince flees his kingdom only to learn his true destiny.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg",
    rating: 5,
  },

  {
    title: "Frozen",
    description:
      "A fearless princess sets out to find her sister and save their kingdom.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/0/05/Frozen_%282013_film%29_poster.jpg",
    rating: 4,
  },

  {
    title: "Avengers: Endgame",
    description: "The Avengers unite for one final stand against Thanos.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/8/8a/The_Avengers_%282012_film%29_poster.jpg",
    rating: 5,
  },

  {
    title: "Joker",
    description: "A failed comedian descends into madness in Gotham City.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/e/e1/Joker_%282019_film%29_poster.jpg/250px-Joker_%282019_film%29_poster.jpg",
    rating: 5,
  },
  {
    title: "Inception",
    description: "A thief who steals corporate secrets through dream-sharing.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg",
    rating: 5,
  },
  {
    title: "Interstellar",
    description: "A journey through space to save humanity.",
    imageUrl:
      "https://m.media-amazon.com/images/I/91vIHsL-zjL.AC_UF894,1000_QL80.jpg",
    rating: 4,
  },
];
export default films;
