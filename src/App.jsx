import React from "react";
import Cards from "./components/cards";
import Header from "./components/header";
const App = () => {
 const pp = [
  {
    name: "Satyam Jha",
    address: "Los Angeles, CA",
    profileImage: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    description: "Frontend focused developer with strong sense of UI/UX and pixel perfect implementation.",
    focusArea: ["Design", "Frontend Developer", "React"],
    pay: "$480/hr",
    projects: 12
  },
  {
    name: "Aarav Mehta",
    address: "Mumbai, India",
    profileImage: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    description: "Full-stack engineer who loves building scalable backend services and clean architectures.",
    focusArea: ["Node.js", "Express", "MongoDB"],
    pay: "$120/hr",
    projects: 9
  },
  {
    name: "Rishi Sharma",
    address: "Bangalore, India",
    profileImage: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    description: "UI engineer skilled in animation, transitions and crafting premium layouts.",
    focusArea: ["React", "TailwindCSS", "GSAP"],
    pay: "$160/hr",
    projects: 15
  },
  {
    name: "Naina Kapoor",
    address: "San Francisco, USA",
    profileImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    description: "Backend engineer with experience in microservices, load balancing and cloud deployments.",
    focusArea: ["Go", "Docker", "Kubernetes"],
    pay: "$260/hr",
    projects: 18
  },
  {
    name: "Kabir Chauhan",
    address: "Toronto, Canada",
    profileImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    description: "Mobile developer focusing on modern react-native cross platform apps.",
    focusArea: ["React Native", "Expo", "iOS/Android"],
    pay: "$150/hr",
    projects: 7
  },
  {
    name: "Sarah Miller",
    address: "New York, USA",
    profileImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    description: "Designer turned engineer with strong typography, spacing and visual hierarchy understanding.",
    focusArea: ["Figma", "Design Systems", "Brand"],
    pay: "$200/hr",
    projects: 11
  },
  {
    name: "Arjun Verma",
    address: "Delhi, India",
    profileImage: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c",
    description: "Backend developer who writes scalable, robust APIs with high performance.",
    focusArea: ["Java", "Spring Boot", "MySQL"],
    pay: "$140/hr",
    projects: 10
  },
  {
    name: "Emily Davis",
    address: "Seattle, USA",
    profileImage: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7",
    description: "Product-minded engineer who collaborates closely with PM & design teams to ship great features.",
    focusArea: ["Product Thinking", "React", "Next.js"],
    pay: "$300/hr",
    projects: 16
  },
  {
    name: "Leo Fernandez",
    address: "London, UK",
    profileImage: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce",
    description: "Security oriented engineer aware of modern web vulnerabilities and exploit patterns.",
    focusArea: ["Security", "Pentesting", "OWASP"],
    pay: "$400/hr",
    projects: 20
  },
  {
    name: "Maya Roy",
    address: "Sydney, Australia",
    profileImage: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df",
    description: "Frontend engineer with deep knowledge of component driven architecture.",
    focusArea: ["React", "Typescript", "Component Design"],
    pay: "$190/hr",
    projects: 13
  },
  // next 10
{
  name: "Jayden Carter",
  address: "Texas, USA",
  profileImage: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
  description: "Scalable distributed systems engineer who optimizes performance at massive scale.",
  focusArea: ["AWS", "SRE", "Distributed Systems"],
  pay: "$320/hr",
  projects: 21
},
{
  name: "Olivia Brooks",
  address: "Berlin, Germany",
  profileImage: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
  description: "Clean code oriented mobile engineer who cares about DX and performance.",
  focusArea: ["SwiftUI", "iOS", "UI Kit"],
  pay: "$230/hr",
  projects: 14
},
{
  name: "Ethan Lee",
  address: "Tokyo, Japan",
  profileImage: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef",
  description: "Full stack developer with creative design background blending art & tech.",
  focusArea: ["Next.js", "ThreeJS", "WebGL"],
  pay: "$270/hr",
  projects: 17
},
{
  name: "Sophia Turner",
  address: "Paris, France",
  profileImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
  description: "Top notch UX designer deeply involved in research and data backed design.",
  focusArea: ["UX Research", "Figma", "Design Ops"],
  pay: "$260/hr",
  projects: 19
},
{
  name: "Noah Wilson",
  address: "Stockholm, Sweden",
  profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
  description: "Cloud first engineer, runs platform infra for enterprise scale clients.",
  focusArea: ["GCP", "Terraform", "Infra"],
  pay: "$350/hr",
  projects: 22
},
{
  name: "Zara Ali",
  address: "Dubai, UAE",
  profileImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
  description: "E-commerce focused frontend dev with conversion rate optimization knowledge.",
  focusArea: ["Next.js", "Conversion", "A/B"],
  pay: "$180/hr",
  projects: 12
},
{
  name: "Yuvraj Singh",
  address: "Pune, India",
  profileImage: "https://images.unsplash.com/photo-1511367461989-f85a21fda167",
  description: "Fast executing dev who loves shipping MVPs ultra fast.",
  focusArea: ["React", "Firebase", "Rapid Dev"],
  pay: "$130/hr",
  projects: 8
},
{
  name: "Hannah Scott",
  address: "Dublin, Ireland",
  profileImage: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  description: "AI integrated product builder focusing on LLM powered apps.",
  focusArea: ["LLM", "OpenAI", "RAG"],
  pay: "$400/hr",
  projects: 15
},
{
  name: "Ishaan Gupta",
  address: "Hyderabad, India",
  profileImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
  description: "System design specialist with focus on fault tolerance & observability.",
  focusArea: ["System Design", "Monitoring", "APM"],
  pay: "$270/hr",
  projects: 18
},
{
  name: "Victoria Brown",
  address: "California, USA",
  profileImage: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
  description: "Creative frontend dev who builds modern UI animations & interactions.",
  focusArea: ["Animation", "React", "Micro interactions"],
  pay: "$210/hr",
  projects: 14
}

];



  return (
    <div className="parent">
      <Header />
      {pp.map(function (elem,i) {
        return (
          <Cards
          key={i}
            name={elem.name}
            address={elem.address}
            des={elem.description}
            focus={elem.focusArea}
            pay={elem.pay}
            project={elem.projectCount}
            profile={elem.profileImage}
          />
        );
      })}
    </div>
  );
};

export default App;
