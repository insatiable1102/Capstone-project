import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  getCurrentUserId() {
    throw new Error('Method not implemented.');
  }
  private loggedInUser: string | null = null;

  constructor() {
    // If already logged in, restore session
    this.loggedInUser = localStorage.getItem('loggedInUser');
  }

  register(username: string, password: string): boolean {
    let users = JSON.parse(localStorage.getItem('users') || '[]');

    // Check if user already exists
    if (users.find((u: any) => u.username === username)) {
      return false;
    }

    users.push({ username, password });
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }

  login(username: string, password: string): boolean {
    let users = JSON.parse(localStorage.getItem('users') || '[]');

    const user = users.find((u: any) => u.username === username && u.password === password);
    if (user) {
      this.loggedInUser = username;
      localStorage.setItem('loggedInUser', username);
      return true;
    }
    return false;
  }

  logout() {
    this.loggedInUser = null;
    localStorage.removeItem('loggedInUser');
  }

  isAuthenticated(): boolean {
    return this.loggedInUser !== null;
  }
}

