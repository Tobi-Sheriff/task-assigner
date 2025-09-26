export class Task {
  id: number;
  assignedTo: string;
  title: string;
  taskContent: string;
  importance: string;
  deadline: Date;
  completed: boolean = false;

  constructor(taskData?: any) {
    this.id = taskData?.id,
    this.assignedTo = taskData?.assignedTo,
    this.title = taskData?.title,
    this.taskContent = taskData?.taskContent,
    this.importance = taskData?.importance,
    this.deadline = new Date(),
    this.completed = taskData?.completed
  }
}
