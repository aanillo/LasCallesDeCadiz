import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Barrio } from '../../models/barrio';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { BarrioService } from '../../services/barrio.service';
import { CalleService } from '../../services/calle.service';
import { PersonaService } from '../../services/persona.service';

@Component({
  selector: 'app-barrio-item',
  imports: [ CommonModule, FormsModule ],
  templateUrl: './barrio-item.component.html',
  styleUrl: './barrio-item.component.css'
})
export class BarrioItemComponent {

  barrio?: Barrio;
  calles: any[] = [];
  personas: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private barrioService: BarrioService,
    private calleService: CalleService,
    private personaService: PersonaService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.barrioService.getBarrios().subscribe(data => {
      this.barrio = data.find(b => b.id === id);
    });

    this.getPersonasBarrio(id);
    this.getCallesBarrio(id);
  }

 getCallesBarrio(id: number): void {
  this.calleService.getCalles().subscribe(data => {
    this.calles = data.filter(calle => Number(calle.barrioId) === id);
  });
}

  getPersonasBarrio(id: number) {
    this.personaService.getPersonas().subscribe(data => {
      this.personas = data.filter(persona => Number(persona.barrioId) === id);
    });
  }

  goToCalle(calle: any): void {
    this.router.navigate(['/home/calle', calle.id]);
  }

}
