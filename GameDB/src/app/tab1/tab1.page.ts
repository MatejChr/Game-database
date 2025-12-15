import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonSearchbar, 
  IonList, IonItem, IonLabel, IonThumbnail, IonButtons, 
  IonButton, IonIcon, IonModal, IonSelect, IonSelectOption, IonRange,
  IonBadge
} from '@ionic/angular/standalone';
import { GameService, Game } from '../services/game';
import { addIcons } from 'ionicons';
import { filter } from 'ionicons/icons';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule, DatePipe,
    IonHeader, IonToolbar, IonTitle, IonContent, IonSearchbar, 
    IonList, IonItem, IonLabel, IonThumbnail, IonButtons, 
    IonButton, IonIcon, IonModal, IonSelect, IonSelectOption, IonRange,
    IonBadge
  ],
})
export class Tab1Page {
  private gameService = inject(GameService);
  
  games: Game[] = [];
  isLoading = false;

  searchTerm = '';
  selectedGenre = '';
  minMetacritic = 0;
  ordering = '-metacritic';

  genres = [
    { name: 'Akční', slug: 'action' },
    { name: 'Indie', slug: 'indie' },
    { name: 'Adventure', slug: 'adventure' },
    { name: 'RPG', slug: 'role-playing-games-rpg' },
    { name: 'Strategie', slug: 'strategy' },
    { name: 'Shooter', slug: 'shooter' },
    { name: 'Sportovní', slug: 'sports' },
    { name: 'Závodní', slug: 'racing' }
  ];

  constructor() {
    addIcons({ filter });
    this.loadGames();
  }

  loadGames(event?: any) {
    if (event && event.detail.value !== undefined) {
      this.searchTerm = event.detail.value;
    }

    this.isLoading = true;
    
    this.gameService.getGames(this.searchTerm, this.selectedGenre, this.minMetacritic, this.ordering)
      .subscribe((res: any) => {
        this.games = res.results;
        this.isLoading = false;
      });
  }

  applyFilter(modal: any) {
    modal.dismiss();
    this.loadGames();
  }

  pinFormatter(value: number) {
    return `${value}`;
  }

  getScoreColor(score: number | undefined): string {
    if (!score) return 'medium';
    if (score >= 75) return 'success';
    if (score >= 50) return 'warning';
    return 'danger';
  }
}