import { Component } from '@angular/core';
import { BarrioService } from '../../services/barrio.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-barrios',
  imports: [ CommonModule, FormsModule ],
  templateUrl: './barrios.component.html',
  styleUrl: './barrios.component.css'
})
export class BarriosComponent {

  barrios: any[] = [];

  constructor(private service: BarrioService) {}

  ngOnInit(): void {
    this.getBarrios();
  }

  getBarrios(): void {
    this.service.getBarrios().subscribe(data => {
      this.barrios = data;
    });
  }

}
