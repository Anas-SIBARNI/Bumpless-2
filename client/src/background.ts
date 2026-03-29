// // Interface pour le typage du config object
// interface TankPatternConfig {
//     nbLines?: number;
//     tanksPerLine?: number;
//     tankSize?: number;
//     gap?: number;
//     imgSrc?: string;
//     speed?: number;
//     startTop?: number;
//     lineSpacing?: number;
// }

// /**
//  * Génère le pattern de lignes de tanks
//  */
// export function generateTankPattern({
//     nbLines = 5,
//     tanksPerLine = 6,
//     tankSize = 112,
//     gap = 24,
//     imgSrc = "assets/image/Tank/player1_step1.png",
//     speed = 8,
//     startTop = -100,
//     lineSpacing = 17,
// }: TankPatternConfig = {}): void {
//     const container = document.querySelector(".background") as HTMLDivElement;
//     if (!container) return;
//     container.innerHTML = "";

//     for (let i = 0; i < nbLines; i++) {
//         const isLeft = i % 2 === 0;
//         const top = startTop + i * lineSpacing;

//         const line = document.createElement("div");
//         line.className = `${isLeft ? "line-left" : "line-right"} absolute flex -left-20`;
//         line.style.top = `${top}%`;
//         line.style.gap = `${gap}px`;
//         line.style.animationDuration = `${speed}s`;

//         for (let t = 0; t < tanksPerLine * 2; t++) {
//             const img = document.createElement("img") as HTMLImageElement;
//             img.src = imgSrc;
//             img.style.width = `${tankSize}px`;
//             img.style.height = `${tankSize}px`;
//             img.className = `${isLeft ? "-rotate-90" : "rotate-90"} object-contain shrink-0`;
//             line.appendChild(img);
//         }

//         container.appendChild(line);
//     }
// }

// // Appel par défaut avec tes paramètres
// export default function initDefaultTankPattern(): void {
//     generateTankPattern({
//         nbLines: 25,
//         tanksPerLine: 75,
//         tankSize: 112,
//         gap: 24,
//         imgSrc: "assets/image/Tank/player1_step1.png",
//         speed: 13,
//         startTop: -100,
//         lineSpacing: 17,
//     });
// }

// generateTankPattern({
//     nbLines: 25,
//     tanksPerLine: 75,
//     tankSize: 112,
//     gap: 24,
//     imgSrc: "assets/image/Tank/player1_step1.png",
//     speed: 13,
//     startTop: -100,
//     lineSpacing: 17,
// });
