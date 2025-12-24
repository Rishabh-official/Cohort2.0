const people = [
    {
      fullName: "Elon Musk",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Elon_Musk_Royal_Society.jpg/330px-Elon_Musk_Royal_Society.jpg",
      profession: "Entrepreneur",
      description: "CEO of Tesla and SpaceX, known for innovation in electric vehicles and space technology.",
      tags: ["technology", "business", "space"]
    },
    {
      fullName: "Sundar Pichai",
      img: "https://s7d1.scene7.com/is/image/wbcollab/sundar_pichai_google_ceo-1?qlt=75&resMode=sharp2",
      profession: "CEO of Google",
      description: "Indian-American business executive and the CEO of Alphabet and Google.",
      tags: ["google", "leadership", "tech"]
    },
    {
      fullName: "Virat Kohli",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXd7IOQ0NKyGMznUdvuNfPqT1PjyLLWs2PlA&s",
      profession: "Cricketer",
      description: "Former captain of the Indian cricket team and one of the greatest batsmen of modern era.",
      tags: ["cricket", "sports", "india"]
    },
    {
      fullName: "Priyanka Chopra",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg3KWTQ2_ErEvNyhEUPuTKQTwDM9Us6HzV1A&s",
      profession: "Actor & Producer",
      description: "Indian actress, singer, and producer who has achieved global recognition.",
      tags: ["actor", "bollywood", "hollywood"]
    },
    {
      fullName: "A. P. J. Abdul Kalam",
      img: "https://eduindex.org/wp-content/uploads/2021/07/9c130f4a650c7f7c799a898d101c474c.jpg?w=952",
      profession: "Scientist & President",
      description: "Former President of India, aerospace scientist, and an inspiration to millions.",
      tags: ["science", "india", "inspiration"]
    }
  ];

  let sum = ' ';
  people.forEach(function(elem){
    sum += `<div class="card">
    <img src="${elem.img}" alt="">
<h2>${elem.fullName}</h2>
<h3>${elem.profession}</h3>
<p>${elem.description}</p>
</div>`
  });

var d = document.querySelector("#main");
d.innerHTML = sum