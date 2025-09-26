import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { Task } from '../models/task';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'http://localhost:3000'

  constructor(private http: HttpClient) { }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/users`).pipe(
      map((response: any[]) =>
        response.map(user =>
          new User(user)
        )
      )
    );
  }

  createTask(task: Task): Observable<Task[]> {
    return this.http.post<Task[]>(`${this.apiUrl}/tasks`, task)
  }

  getAllTask(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}/tasks`).pipe(
      map((response: any[]) =>
        response.map(task =>
          new Task(task)
        )
      )
    );
  }

  getTaskById(firstname: string): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}/tasks?assignedTo=${firstname}`).pipe(
      map((response: any[]) => {
        if (!response) {
          throw new Error('User not found');
        }
        return response;
      })
    );
  }
}
