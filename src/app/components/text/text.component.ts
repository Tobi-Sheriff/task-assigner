import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-text',
  templateUrl: './text.component.html',
  styleUrls: ['./text.component.css']
})
export class TextComponent implements OnInit {

  defaultImportance = 'high';
  importance = ['High', 'Medium', 'Low'];

  constructor(private api: ApiService) { }

  ngOnInit(): void {
  }

  createTask(userTask: NgForm) {
    let taskData = userTask.form.value
    this.api.createTask(taskData);
  }
}
