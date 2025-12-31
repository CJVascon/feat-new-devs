import { sleep } from "../../infrastructure/utils/sleep";
import type { User } from "../../infrastructure/types";

export async function getAllNewDevs(): Promise<User[]> {
  await sleep(1000);

  return [
    {
      id: 1,
      name: "Lindon Jhonson",
      email: "lindon@email.com",
      points: 120,
      lastActiveAt: new Date().toISOString(),
      role: "programer",
      preferredShifts: ["morning"],
      availableHoursPerDay: 4,
      developerProfile: "executor",
      programmingLevel: "intermediate",
      githubLink: "https://github.com/lindon",
      pictureLink: "https://github.com/lindon.png",
    },
    {
      id: 2,
      name: "João Silva",
      email: "joao@email.com",
      points: 80,
      lastActiveAt: new Date().toISOString(),
      role: "applicant",
      preferredShifts: ["afternoon"],
      availableHoursPerDay: 3,
      developerProfile: "communicator",
      programmingLevel: "basic",
      pictureLink: "https://github.com/joao.png",
    },
    {
      id: 3,
      name: "Maria Gomes",
      email: "maria@email.com",
      points: 95,
      lastActiveAt: new Date().toISOString(),
      role: "applicant",
      preferredShifts: ["night"],
      availableHoursPerDay: 5,
      developerProfile: "analytical",
      programmingLevel: "basic",
      githubLink: "https://github.com/maria",
      pictureLink: "https://github.com/maria.png",
    },
  ];
}
