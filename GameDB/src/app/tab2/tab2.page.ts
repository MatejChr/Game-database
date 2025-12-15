import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonList, 
  IonItem, IonLabel, IonThumbnail, IonSegment, IonSegmentButton, IonBadge 
} from '@ionic/angular/standalone';
import { StorageService, GameStatus } from '../services/storage';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonList, 
    IonItem, IonLabel, IonThumbnail, IonSegment, IonSegmentButton, IonBadge
  ]
})
export class Tab2Page {
  public storageService = inject(StorageService);
  selectedSegment: GameStatus = 'playing';

  constructor() {}

  ionViewWillEnter() {
    this.storageService.loadFavorites();
  }

  getFilteredGames() {
    return this.storageService.favorites.filter(g => g.status === this.selectedSegment);
  }

  // Stejná funkce pro barvy
  getScoreColor(score: number | undefined): string {
    if (!score) return 'medium';
    if (score >= 75) return 'success';
    if (score >= 50) return 'warning';
    return 'danger';
  }
}