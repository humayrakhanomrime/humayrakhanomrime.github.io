import type { Profile, ResearchInterest } from "@/types";

export const profile: Profile = {
  name: "Humayra Khanom Rime",
  subtitle: "Graduate Student @ MTSU",
  location: "Murfreesboro, TN",
  image: "/prof_pic.jpeg",
  summary:
    "Graduate student in Engineering Technology at MTSU with peer-reviewed publications in graph models, attention mechanisms, and intelligent fault diagnosis.",
  bio: `I am currently a Graduate Researcher and Teaching Assistant at <a href="https://www.mtsu.edu/" target="_blank" rel="noopener noreferrer">Middle Tennessee State University (MTSU)</a>, where I am pursuing an M.S. in Engineering Technology. My research focuses on graph models, attention mechanisms, and intelligent fault diagnosis, with peer-reviewed publications across these areas.<br/><br/><p> My recent research explores whether node-level out-of-distribution
  detection on graphs truly requires <a href="https://openreview.net/forum?id=jmbgVdHDlL" target="_blank" rel="noopener noreferrer">stochastic uncertainty</a> (<strong>ICLR 2027</strong>). I have also contributed to
  <a href="https://github.com/InfinitiBit/graphbit" target="_blank" rel="noopener noreferrer">GraphBit</a>, a graph-based framework for multi-agent orchestration. Before joining MTSU, I worked as a Junior AI Engineer at
  <a href="https://www.infinitibit.com/" target="_blank" rel="noopener noreferrer">InfinitiBit</a>,
  where I designed memory architectures for agentic AI systems.
  I earned my B.Sc. in Computer Science and Engineering from the
  <a href="https://ru.ac.bd/" target="_blank" rel="noopener noreferrer">University of Rajshahi</a>,
  Bangladesh.
 <br/><br/>📢 If you are interested in collaboration, please feel free to reach out via email.`,
  socials: [
    {
      platform: "email",
      url: "mailto:humayra.k.rime@ieee.org",
      label: "humayra.k.rime@ieee.org",
    },
    {
      platform: "github",
      url: "https://github.com/humayrakhanomrime",
      label: "h-k-r",
    },
    {
      platform: "scholar",
      url: "https://scholar.google.com/citations?user=VYSzUF8AAAAJ&hl=en",
      label: "Google Scholar",
    },
    {
      platform: "orcid",
      url: "https://orcid.org/0009-0009-3052-8336",
      label: "ORCID",
    },
    {
      platform: "linkedin",
      url: "https://www.linkedin.com/in/humayrakhanomrime/",
      label: "LinkedIn",
    },
  ],
};

export const researchInterests: ResearchInterest[] = [
  {
    title: "Deep Learning",
    description:
      "Neural architectures for real-world sensing and decision-making",
  },
  {
    title: "Graph Neural Networks",
    description: "Graph attention networks for fault diagnosis",
  },
  {
    title: "3D Image Analysis",
    description: "Hyperspectral image classification",
  },
  {
    title: "Fault Diagnosis",
    description: "Intelligent fault detection in photovoltaic systems",
  },
  {
    title: "Deep Generative Models",
    description: "Generative approaches for AI applications",
  },
];
