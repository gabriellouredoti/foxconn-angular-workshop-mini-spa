import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UserService {
  users = signal(['Ana', 'João', 'Maria']);

  addNewUser(nome: string) {
    this.users.update((lista) => [...lista, nome]);
  }

  removeUser(nome: string) {
    this.users.update((lista) => lista.filter((user) => user !== nome));
  }
}
