import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonService } from '../services/person.service';

@Component({
  selector: 'app-delete-person',
  templateUrl: './delete-person.component.html'
})
export class DeletePersonComponent implements OnInit {

  id!: number;

  constructor(
    private route: ActivatedRoute,
    private service: PersonService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
  }

  delete(): void {
    this.service.deletePerson(this.id).subscribe(() => {
      alert('Person deleted successfully');
      this.router.navigate(['/']);
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}
