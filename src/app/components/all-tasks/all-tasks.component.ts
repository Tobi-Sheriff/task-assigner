import { Component, OnInit } from '@angular/core';
import { Task } from 'src/app/models/task';
import { ApiService } from 'src/app/services/api.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-all-tasks',
  templateUrl: './all-tasks.component.html',
  styleUrls: ['./all-tasks.component.css']
})
export class AllTasksComponent implements OnInit {
  tasks: Task[] = [];
  private subscriptions: Subscription[] = [];
  showCompleted: boolean = false;

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.subscriptions.push(
      this.api.getAllTask().subscribe((tasks: Task[]) => {
        this.getTasks(tasks);
      })
    )
  }

  getTasks(tasks: Task[]) {
    this.tasks = tasks.filter(f => this.showCompleted || !f.completed);
    console.log(this.tasks);
    console.log(this.showCompleted);
  }

  taskCount(): number {
    return this.tasks.filter(f => !f.completed).length;
  }

  clicked() {
    console.log(this.tasks);
    console.log(this.showCompleted);
  }

  // showCompleted() {
  //   this.completed = !this.completed;
  //   this.tasks = this.tasks.filter(f => !this.completed || !f.completed);
  //   console.log(this.tasks);
  // }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

}
