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
      demoAvailable: false,
    },
    revolutTracker: {
      repository: "https://github.com/chemokita13/revoluttraquer",
    },
    minecraft: {
      repository: null,
      demo: "https://minecraft-reactjs.vercel.app",
    },
    digitCnn: {
      repository: null,
    },
  },
};
