import { Component, inject, OnInit, signal } from '@angular/core';
import { UserService } from '../../services/user-service.service';
import { User } from '../../interfaces/user.interface';

@Component({
  selector: 'app-user-info-page',
  templateUrl: './user-info-page.component.html',
  styleUrl: './user-info-page.component.css'
})
export class UserInfoPageComponent implements OnInit{

  private usersService = inject(UserService);
  public userId = signal(1);
  public currentUser = signal<User | undefined>(undefined); // Datos del usuario
  public userWasFound = signal(true);

  ngOnInit(): void {
    this.loadUser(this.userId())
  }

  loadUser( id: number ) {
    if(id <= 0) return;

    this.userId.set(id);

    this.currentUser.set( undefined ) // Opcional, da la sensación que se limpian los campos de información

    this.usersService.getUserById( id )
      .subscribe( {
        next: (user) => {
          this.currentUser.set( user );
          this.userWasFound.set( true );
        },
        error: () => {
          this.userWasFound.set( false );
          this.currentUser.set( undefined );
        },
      } )
  }

}
