import { Component, Input,Output, OnInit, OnChanges, OnDestroy, SimpleChanges , EventEmitter} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Contact } from '../contact.interface';
 
@Component({
  selector: 'app-liste-contacts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './liste-contacts.html',
})
export class ListeContacts implements OnInit, OnChanges, OnDestroy {

  @Input() contacts: Contact[] = [];
  @Output() contactSupprime = new EventEmitter<number>();

  recherche: string = '';
  dateChargement: string = '';
  nombreAjouts: number = 0;

  constructor() {
    console.log('[1] constructor');
  }

  ngOnInit(): void {
    console.log('[2] ngOnInit');
    this.dateChargement = new Date().toLocaleTimeString('fr-FR');
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['contacts'] && !changes['contacts'].firstChange) {
      this.nombreAjouts++;
    }
  }

  ngOnDestroy(): void {
    console.log('[3] destroy');
  }

  get contactsFiltres(): Contact[] {
    if (!this.recherche.trim()) return this.contacts;

    return this.contacts.filter(c =>
      c.nom.toLowerCase().includes(this.recherche.toLowerCase()) ||
      c.email.toLowerCase().includes(this.recherche.toLowerCase())
    );
  }

  supprimer(index: number): void {
    this.contactSupprime.emit(index);
  }
}