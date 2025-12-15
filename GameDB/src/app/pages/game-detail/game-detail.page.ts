import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, 
  IonFab, IonFabButton, IonIcon, IonSpinner, IonLabel,
  IonChip, IonGrid, IonRow, IonCol, IonButton, IonBadge,
  ActionSheetController 
} from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';
import { GameService } from 'src/app/services/game';
import { StorageService } from 'src/app/services/storage';
import { addIcons } from 'ionicons';
import { 
  heart, heartOutline, gameController, checkmarkCircle, 
  bookmark, trash, close, time, globe, logoReddit, laptop 
} from 'ionicons/icons';

@Component({
  selector: 'app-game-detail',
  templateUrl: './game-detail.page.html',
  styleUrls: ['./game-detail.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, 
    IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, 
    IonFab, IonFabButton, IonIcon, IonSpinner, IonLabel,
    IonChip, IonGrid, IonRow, IonCol, IonButton, IonBadge
  ]
})
export class GameDetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  private gameService = inject(GameService);
  public storageService = inject(StorageService);
  private actionSheetCtrl = inject(ActionSheetController);

  game: any = null;

  constructor() {
    addIcons({ 
      heart, heartOutline, gameController, checkmarkCircle, 
      bookmark, trash, close, time, globe, logoReddit, laptop 
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.gameService.getGameDetails(id).subscribe(data => {
        this.game = data;
        this.storageService.loadFavorites();
      });
    }
  }

  // Pomocná funkce pro barvu Metascore
  getScoreColor(score: number | undefined): string {
    if (!score) return 'medium';
    if (score >= 75) return 'success';
    if (score >= 50) return 'warning';
    return 'danger';
  }

  async presentActionSheet() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Knihovna her',
      buttons: [
        {
          text: 'Právě hraji',
          icon: 'game-controller',
          handler: () => this.storageService.addOrUpdateFavorite(this.game, 'playing')
        },
        {
          text: 'Dohráno',
          icon: 'checkmark-circle',
          handler: () => this.storageService.addOrUpdateFavorite(this.game, 'played')
        },
        {
          text: 'Chci si zahrát',
          icon: 'bookmark',
          handler: () => this.storageService.addOrUpdateFavorite(this.game, 'want')
        },
        {
          text: 'Odebrat z knihovny',
          role: 'destructive',
          icon: 'trash',
          handler: () => this.storageService.removeFavorite(this.game.id)
        },
        {
          text: 'Zrušit',
          role: 'cancel',
          icon: 'close'
        }
      ]
    });

    await actionSheet.present();
  }
}