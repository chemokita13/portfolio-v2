type PersonalProjectId = "tetris" | "revolutTracker" | "minecraft" | "digitCnn";

type PersonalProjectLinks = {
  repository: string | null;
  demo?: string;
  demoAvailable?: boolean;
};

export const projectUrls: {
  openSource: Record<"berealApi" | "berealGate", string>;
  personal: Record<PersonalProjectId, PersonalProjectLinks>;
} = {
  openSource: {
    berealApi: "https://github.com/chemokita13/beReal-api",
    berealGate: "https://github.com/chemokita13/BeRealGate",
  },
  personal: {
    tetris: {
      repository: "https://github.com/chemokita13/tetris",
      demo: "https://tetris.jmpahino.dev",
      demoAvailable: true,
    },
    revolutTracker: {
      repository: "https://github.com/chemokita13/revoluttraquer",
    },
    minecraft: {
      repository: "https://github.com/chemokita13/minecraft-reactjs",
      demo: "https://minecraft-reactjs.vercel.app",
      demoAvailable: true,
    },
    digitCnn: {
      repository: "https://github.com/chemokita13/detectNumbers_Tensorflow.js",
      demo: "https://numbers.jmpahino.dev",
      demoAvailable: true,
    },
  },
};
