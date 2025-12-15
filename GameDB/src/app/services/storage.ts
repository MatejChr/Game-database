import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Game } from './game';

const KEY = 'favorite_games';

// Definice možných stavů
export type GameStatus = 'playing' | 'played' | 'want';

// Rozšířený interface uložené hry
export interface SavedGame extends Game {
  status: GameStatus;
}

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  favorites: SavedGame[] = [];

  constructor() { }

  async loadFavorites() {
    const { value } = await Preferences.get({ key: KEY });
    this.favorites = value ? JSON.parse(value) : [];
  }

  async addOrUpdateFavorite(game: Game, status: GameStatus) {
    await this.loadFavorites();
    
    const index = this.favorites.findIndex(g => g.id === game.id);
    
    // Vytvoříme objekt s novým statusem
    const gameToSave: SavedGame = { ...game, status };

    if (index > -1) {
      // Pokud hra existuje, přepíšeme ji (změní se status)
      this.favorites[index] = gameToSave;
    } else {
      // Pokud neexistuje, přidáme na začátek
      this.favorites.unshift(gameToSave);
    }

    await this.saveToDisk();
  }

  async removeFavorite(gameId: number) {
    await this.loadFavorites();
    this.favorites = this.favorites.filter(g => g.id !== gameId);
    await this.saveToDisk();
  }

  private async saveToDisk() {
    await Preferences.set({ key: KEY, value: JSON.stringify(this.favorites) });
  }

  // Zjistí status hry (pro obarvení tlačítka)
  getGameStatus(gameId: number): GameStatus | undefined {
    const found = this.favorites.find(g => g.id === gameId);
    return found ? found.status : undefined;
  }

  isFavorite(gameId: number): boolean {
    return this.favorites.some(g => g.id === gameId);
  }
}