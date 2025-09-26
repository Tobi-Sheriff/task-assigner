import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import { MessengerService } from 'src/app/services/messenger.service';
import { Subscription } from 'rxjs';
import { Task } from 'src/app/models/task';
import { User } from 'src/app/models/user';

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent implements OnInit {

  private subscriptions: Subscription[] = [];
  tasks: Task[] = [];
  hasTask = false;
  user: User = new User('');
  userIsSelected = false;
  // importance = '';

  constructor(private api: ApiService, private msg: MessengerService) { }

  ngOnInit(): void {
    this.subscriptions.push(
      this.msg.getUserDetails().subscribe((user) => {
        this.user = { ...user };
        this.api.getTaskById(this.user.firstname).subscribe(tasks => {
          if (tasks.length) {
            this.tasks = tasks;
            this.hasTask = true;
          }
        })
        this.userIsSelected = true;
        this.hasTask = false;
      })
    )
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

}
