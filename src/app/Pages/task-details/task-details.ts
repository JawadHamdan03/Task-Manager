import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task-service';

@Component({
  selector: 'app-task-details',
  imports: [RouterLink],
  templateUrl: './task-details.html',
  styleUrl: './task-details.css',
})
export class TaskDetails {
  route = inject(ActivatedRoute)
  router = inject(Router)
  taskId= signal<number | null>(null)
  taskService = inject(TaskService)
  task= computed(()=>{
    const id = this.taskId()
    if(!id) return undefined;
    return this.taskService.getTask(id)
  })


  constructor(){
    const id = this.route.snapshot.paramMap.get("id")
    if (id) {
      this.taskId.set(Number(id))
    }
  }

  deleteCurrentTask() {
    const id = this.taskId();
    if (!id) {
      return;
    }

    this.taskService.deleteTask(id);
    this.router.navigate(['/']);
  }
}
