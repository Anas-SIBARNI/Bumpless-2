import View from './View.ts';
import { socket } from '../main.ts';

export default class ScoresView extends View {
    tbody: HTMLElement;

    constructor(element: HTMLElement) {
        super(element);
        this.tbody = element.querySelector<HTMLElement>('tbody')!;
    }

    show() {
        super.show();
        socket.emit('getLeaderboard');

        socket.on('leaderboard', (leaderboard: { player: { name: string, vaincus: number, time: number, Date: string }, score: number }[]) => {
            this.tbody.innerHTML = '';

            if (leaderboard.length === 0) {
                this.tbody.innerHTML = `
                    <tr><td colspan="6" class="text-center text-game-stitle py-6">Aucune partie jouée</td></tr>
                `;
                return;
            }

            leaderboard.forEach((entry, index) => {
                const isFirst = index === 0;
                const date = new Date(entry.player.Date);
                const formatted = `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()} | ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

                this.tbody.innerHTML += `
                    <tr class="bg-game-surface border border-game-border hover:bg-game-surface/50 shadow-sm">
                        <th class="px-4 py-4 rounded-l-lg border-y border-l border-game-border ${isFirst ? 'text-game-accent' : ''}">${index + 1}</th>
                        <td class="px-4 py-4 border-y border-game-border font-medium text-white">${entry.player.name}</td>
                        <td class="px-4 py-4 border-y border-game-border text-xs">${formatted}</td>
                        <td class="px-4 py-4 border-y border-game-border">${Math.round(entry.player.time / 1000)}s</td>
                        <td class="px-4 py-4 border-y border-game-border">${entry.player.vaincus}</td>
                        <td class="px-4 py-4 border-y border-r border-game-border rounded-r-lg ${isFirst ? 'text-game-accent' : ''}">${entry.score}</td>
                    </tr>
                `;
            });
        });
    }
}