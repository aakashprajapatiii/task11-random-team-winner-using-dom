const iplTeams = [
  {
    teamName: "Mumbai Indians",
    fullName: "Mumbai Indians",
    shortName: "MI",
    primaryColor: "#004BA0",
    secondaryColor: "#D1AB3E",
    trophies: 5,
    captain: "Hardik Pandya",
    homeGround: "Wankhede Stadium",
    founded: 2008,
    status: "active"
  },
  {
    teamName: "Chennai Super Kings",
    fullName: "Chennai Super Kings",
    shortName: "CSK",
    primaryColor: "#F9CD05",
    secondaryColor: "#0081C9",
    trophies: 5,
    captain: "Ruturaj Gaikwad",
    homeGround: "MA Chidambaram Stadium",
    founded: 2008,
    status: "active"
  },
  {
    teamName: "Royal Challengers Bangalore",
    fullName: "Royal Challengers Bangalore",
    shortName: "RCB",
    primaryColor: "#EC1C24",
    secondaryColor: "#000000",
    trophies: 0,
    captain: "Faf du Plessis",
    homeGround: "M Chinnaswamy Stadium",
    founded: 2008,
    status: "active"
  },
  {
    teamName: "Kolkata Knight Riders",
    fullName: "Kolkata Knight Riders",
    shortName: "KKR",
    primaryColor: "#3A225D",
    secondaryColor: "#D4AF37",
    trophies: 2,
    captain: "Shreyas Iyer",
    homeGround: "Eden Gardens",
    founded: 2008,
    status: "active"
  },
  {
    teamName: "Rajasthan Royals",
    fullName: "Rajasthan Royals",
    shortName: "RR",
    primaryColor: "#254AA5",
    secondaryColor: "#EA1A85",
    trophies: 1,
    captain: "Sanju Samson",
    homeGround: "Sawai Mansingh Stadium",
    founded: 2008,
    status: "active"
  },
  {
    teamName: "Sunrisers Hyderabad",
    fullName: "Sunrisers Hyderabad",
    shortName: "SRH",
    primaryColor: "#F26522",
    secondaryColor: "#000000",
    trophies: 1,
    captain: "Pat Cummins",
    homeGround: "Rajiv Gandhi Intl Stadium",
    founded: 2013,
    status: "active"
  },
  {
    teamName: "Delhi Capitals",
    fullName: "Delhi Capitals",
    shortName: "DC",
    primaryColor: "#17479E",
    secondaryColor: "#EF1C25",
    trophies: 0,
    captain: "Rishabh Pant",
    homeGround: "Arun Jaitley Stadium",
    founded: 2008,
    status: "active"
  },
  {
    teamName: "Punjab Kings",
    fullName: "Punjab Kings",
    shortName: "PBKS",
    primaryColor: "#D71920",
    secondaryColor: "#A7A9AC",
    trophies: 0,
    captain: "Shikhar Dhawan",
    homeGround: "IS Bindra Stadium",
    founded: 2008,
    status: "active"
  },
  {
    teamName: "Gujarat Titans",
    fullName: "Gujarat Titans",
    shortName: "GT",
    primaryColor: "#1C1C1C",
    secondaryColor: "#0B4973",
    trophies: 1,
    captain: "Shubman Gill",
    homeGround: "Narendra Modi Stadium",
    founded: 2022,
    status: "active"
  },
  {
    teamName: "Lucknow Super Giants",
    fullName: "Lucknow Super Giants",
    shortName: "LSG",
    primaryColor: "#0057A3",
    secondaryColor: "#A72056",
    trophies: 0,
    captain: "KL Rahul",
    homeGround: "Ekana Stadium",
    founded: 2022,
    status: "active"
  },

  // Defunct teams (for completing 15)

  {
    teamName: "Deccan Chargers",
    fullName: "Deccan Chargers Hyderabad",
    shortName: "DCG",
    primaryColor: "#4B92DB",
    secondaryColor: "#F9B233",
    trophies: 1,
    captain: "Adam Gilchrist",
    homeGround: "Rajiv Gandhi Intl Stadium",
    founded: 2008,
    status: "defunct"
  },
  {
    teamName: "Rising Pune Supergiant",
    fullName: "Rising Pune Supergiant",
    shortName: "RPS",
    primaryColor: "#D11D9B",
    secondaryColor: "#2C2C2C",
    trophies: 0,
    captain: "MS Dhoni",
    homeGround: "MCA Stadium",
    founded: 2016,
    status: "defunct"
  },
  {
    teamName: "Gujarat Lions",
    fullName: "Gujarat Lions",
    shortName: "GL",
    primaryColor: "#F36F21",
    secondaryColor: "#0B4EA2",
    trophies: 0,
    captain: "Suresh Raina",
    homeGround: "Saurashtra CA Stadium",
    founded: 2016,
    status: "defunct"
  },
  {
    teamName: "Pune Warriors India",
    fullName: "Pune Warriors India",
    shortName: "PWI",
    primaryColor: "#1D3C6A",
    secondaryColor: "#F6C400",
    trophies: 0,
    captain: "Yuvraj Singh",
    homeGround: "Subrata Roy Sahara Stadium",
    founded: 2011,
    status: "defunct"
  },
  {
    teamName: "Kochi Tuskers Kerala",
    fullName: "Kochi Tuskers Kerala",
    shortName: "KTK",
    primaryColor: "#8A1538",
    secondaryColor: "#F9A01B",
    trophies: 0,
    captain: "Mahela Jayawardene",
    homeGround: "Jawaharlal Nehru Stadium",
    founded: 2011,
    status: "defunct"
  }
];


let btn = document.querySelector("button");
let div = document.querySelector(".box");
let main = document.querySelector("main");
let p = document.querySelector("p");
let allcontent = document.querySelectorAll(".content");
let h1 = document.querySelector("h1");

btn.addEventListener("click", function(){
    
    let num = Math.floor(Math.random()*iplTeams.length);

    p.innerHTML = iplTeams[num].shortName;
    h1.innerHTML = iplTeams[num].fullName;
    allcontent[0].innerHTML = iplTeams[num].trophies;
    allcontent[1].innerHTML = iplTeams[num].captain;
    main.style.backgroundColor = iplTeams[num].secondaryColor;
    div.style.backgroundColor = iplTeams[num].primaryColor;

})