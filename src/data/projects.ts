type Project = {
  id: string;
  title: string;
  status: string;
  summary: string;
  description: string;
  stack: string[];
  alt: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  repo: string;
  demo?: string;
  study: [string, string][];
};
export const projects: Project[] = [
  {
    id: "floor",
    title: "FloorCast",
    status: "Live simulation replay",
    summary: "Adaptive elevator optimization simulator",
    description:
      "An idle elevator can finish a trip far from the next rush of passengers. FloorCast replays the same calls with two parking policies so you can compare passenger waits against empty travel.",
    stack: ["Python", "SimPy", "TypeScript", "Three.js"],
    alt: "Evening rush replay showing last-floor and predictive parking side by side",
    image: "floor.webp",
    imageWidth: 960,
    imageHeight: 762,
    repo: "https://github.com/Voltrezzz/FloorCast",
    demo: "https://voltrezzz.github.io/FloorCast/",
    study: [
      [
        "System architecture",
        "SimPy models calls, queues and multiple cars. The controller reads expected pickups by floor and records parking decisions alongside trip events. A browser replay synchronizes the two runs on a common timeline.",
      ],
      [
        "Forecasting demand",
        "A weekly average gives a statistical baseline. A boosted Poisson model estimates pickup counts from completed call history and calendar features. Both approaches avoid looking ahead at test calls.",
      ],
      [
        "Parking and dispatch",
        "The controller weighs forecast demand by distance to the nearest eligible car. Coverage, access restrictions, travel time and cooldowns constrain empty moves. Passenger dispatch takes priority. Group assignment can send another eligible car when one is occupied.",
      ],
      [
        "Evaluation",
        "Earlier weeks supply training data, validation weeks guide model selection and later dates test the policies. Replaying identical arrivals isolates the parking decision. Compare average wait and empty travel together, since moving more often has a cost.",
      ],
      [
        "Limitations and next steps",
        "Simulated office traffic can miss unusual real-world patterns. I’d test on anonymized building logs and measure energy use alongside distance before drawing conclusions about deployment.",
      ],
    ],
  },
  {
    id: "cine",
    title: "CineMind",
    status: "Live TMDB catalog",
    summary: "Intelligent movie discovery and recommendation platform",
    description:
      "A genre filter can leave hundreds of choices. CineMind ranks related films and shows the genres and plot terms behind each match.",
    stack: ["React", "TypeScript", "Python", "FastAPI", "SQLite"],
    alt: "CineMind’s live Discover page featuring The Dark Knight and movie search",
    image: "cinemind-tmdb.webp",
    imageWidth: 1173,
    imageHeight: 894,
    repo: "https://github.com/Voltrezzz/Cinemind",
    demo: "https://voltrezzz.github.io/Cinemind/",
    study: [
      [
        "Catalog pipeline",
        "Python imports TMDB metadata into SQLite and normalizes genres. A publishing step bundles metadata and sparse feature vectors for the static site. The TMDB token stays in the build environment.",
      ],
      [
        "From query to recommendation",
        "Visitors can search titles and descriptions and filter by year, genre or rating. TF-IDF weights distinctive plot terms. The ranker combines these with genre features and compares films by cosine similarity, excluding the selected film and zero-overlap results.",
      ],
      [
        "Personalization",
        "Ratings and watchlist choices shape a local preference profile. Shared features explain individual recommendations. A new viewer has little history, so popularity helps guide initial suggestions.",
      ],
      [
        "Deployment tradeoffs",
        "The React client can rank a published snapshot without a running API. A separate FastAPI backend supports database-backed use. A snapshot needs a refresh to include new releases, and browser-local preferences stay on that device.",
      ],
    ],
  },
  {
    id: "game",
    title: "Rock Paper Scissors Minus One",
    status: "Playable CLI prototype",
    summary: "A simultaneous decision-making experiment",
    description:
      "Both players reveal two gestures, then withdraw one. The challenge is keeping each choice private until both sides commit.",
    stack: ["C++14", "CMake", "CTest"],
    alt: "Three rounds of the single-player terminal game showing gesture selection, withdrawals and score updates",
    image: "game.webp",
    imageWidth: 1440,
    imageHeight: 950,
    repo: "https://github.com/Voltrezzz/rps-minus-one",
    study: [
      [
        "Game loop",
        "The C++ engine moves through selection, withdrawal, resolution and match completion. The remaining hands decide each round. A win earns one point, a draw earns none and the first player to five wins.",
      ],
      [
        "State and testing",
        "The controller exposes only committed pairs to the opponent policy. A seeded random opponent makes matches repeatable. Rule tests cover all nine gesture comparisons, and match tests check score changes and round history.",
      ],
      [
        "Planned work",
        "The engine supports fallback choices. A real countdown, adaptive opponent and online play remain future work.",
      ],
    ],
  },
];
