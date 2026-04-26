//imports
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Output, EventEmitter } from '@angular/core';
import { Contact } from '../contact.interface';


@Component({
  selector: 'app-formulaire-contact',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './formulaire-contact.html',
})

//component
export class FormulaireContact {

  //Créer et configurer les composants
  titre : string = 'Formulaire de contact';
  version : string = 'Angular 21';

  //Partie A:Interpolation {{ expression }}
  prenom : string = 'Ahmed';
  note : number = 17;
  notes : number[] =[14,16,18,12,17];
  dateAujourdhui : string = new Date().toLocaleDateString('fr-FR');

  //Partie B: Property Binding [propriete]="valeur"
  imageUrl: string = 'https://picsum.photos/200/100';
  boutonActif: boolean = true;
  tailleTexte: number = 18;
  classeCSS: string = 'alerte-info';

  //Partie C — Event Binding (evenement)="methode()"
  compteur: number = 0;
  couleurBouton: string = 'gris';
  texteInput: string = '';
  age : number = 0;

  incrementer(): void {
    this.compteur++;
  }

  decrementer(): void {
    if (this.compteur > 0) this.compteur--;
  }

  reinitialiser(): void {
    this.compteur = 0;
  }

  changerCouleur(c: string): void {
  this.couleurBouton = c;
  }

  onFrappe(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.texteInput = input.value;
  }

  //Partie D : Two-Way Binding [(ngModel)]
  // Propriétés liées au formulaire
  nom: string = '';
  email: string = '';
  telephone: string = '';

//ex4:
@Output() contactSauvegarde = new EventEmitter<Contact>();

sauvegarder(): void {
  if (this.nom.trim() && this.email.trim()) {
    this.contactSauvegarde.emit({
      nom: this.nom,
      email: this.email,
      telephone: this.telephone
    });

    this.nom = this.email = this.telephone = '';
  }else {
      alert('Veuillez remplir le nom et l\'email.');
  }
}




}


