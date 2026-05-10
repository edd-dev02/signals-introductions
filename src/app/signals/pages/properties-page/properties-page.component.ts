import { Component, signal } from '@angular/core';
import { User } from '../../interfaces/user.interface';

@Component({
  selector: 'app-properties-page',
  templateUrl: './properties-page.component.html',
  styleUrl: './properties-page.component.css'
})
export class PropertiesPageComponent {

  public user = signal<User>({
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "Sincere@april.biz",
    phone: "1-770-736-8031 x56442",
    website: "hildegard.org",
  })

  onFieldUpdated(field: keyof User, value: string) {
    
    this.user.update( current => {

      switch(field) {
        case 'email':
          current.email = value;
          break;
        case 'name':
          current.name = value;
          break;
        case 'username':
          current.username = value;
          break;
        case 'id':
          current.id = Number( value );
          break;
        
      }

      return current;
    })

  }

}
