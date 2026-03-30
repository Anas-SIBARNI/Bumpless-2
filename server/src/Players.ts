export interface PlayerData {
    name: string;
    vaincus: number;
    Date: Date;
    time: number; // ms en jeu
}

export default class Player {
    static players: PlayerData[] = [];

    static getScore(player: PlayerData): number {
        return player.time * player.vaincus;
    }

    static getLeaderboard() {
        return Player.players
            .map(p => ({ player: p, score: Player.getScore(p) }))
            .sort((a, b) => b.score - a.score);
    }
}