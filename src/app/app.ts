import { Component ,OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormulaireContact} from './formulaire-contact/formulaire-contact'
import { ListeContacts } from './liste-contacts/liste-contacts';
import { Contact } from './contact.interface';


@Component({
  selector: 'app-root',
  standalone: true,
  imports : [CommonModule,FormulaireContact, ListeContacts],
  template:`
     <h1>Gestionnaire de Contacts</h1>

    <!-- FORM -->
    <app-formulaire-contact
      (contactSauvegarde)="ajouterContact($event)">
    </app-formulaire-contact>

    <!-- LIST -->
    <app-liste-contacts
      [contacts]="mesContacts"
      (contactSupprime)="supprimerContact($event)">
    </app-liste-contacts>
   `
})

export class AppComponent implements OnInit {

  mesContacts: Contact[] = [];

  constructor() {}

  ngOnInit(): void {
    this.mesContacts = [
      { nom: 'Ali Benali', email: 'ali@example.com', telephone: '0600000001' },
      { nom: 'Sara Alami', email: 'sara@example.com', telephone: '0600000002' }
    ];
  }

  ajouterContact(contact: Contact): void {
    this.mesContacts = [...this.mesContacts, contact];
  }

  supprimerContact(index: number): void {
    this.mesContacts = this.mesContacts.filter((_, i) => i !== index);
  }
  get nombreContacts(): number {
return this.mesContacts.length;
}
get messageStatut(): string {
if (this.mesContacts.length === 0) return 'Carnet vide';
if (this.mesContacts.length === 1) return '1 contact';
return `${this.mesContacts.length} contacts`;
}



}
  

