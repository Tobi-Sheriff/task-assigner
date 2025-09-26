import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { User } from '../models/user';
import { Task } from '../models/task';

@Injectable({
  providedIn: 'root'
})
export class MessengerService {

  private userSubject = new Subject<User>();
  private taskSubject = new Subject<Task>();

  constructor() { }

  sendUserDetails(user: User) {
    this.userSubject.next(user)
  }

  getUserDetails() {
    return this.userSubject.asObservable();
  }

  sendTask(task: Task) {
    this.taskSubject.next(task)
  }

  getTask() {
    return this.taskSubject.asObservable();
  }
}
