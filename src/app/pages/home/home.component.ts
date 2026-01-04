import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { UserCardComponent } from '../../components/user-card/user-card.component';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule, UserCardComponent, FormsModule],
  templateUrl: `./home.component.html`,
})
export class HomeComponent {
  newUser = '';

  constructor(public userService: UserService) {}

  handleNewUser() {
    if (this.newUser) {
      this.userService.addNewUser(this.newUser);
      this.newUser = '';
    }
  }

  handleRemoveUser(nome: string) {
    if (nome) this.userService.removeUser(nome);
  }
}
