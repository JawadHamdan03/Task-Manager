import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../../services/task-service';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
  private fb = inject(FormBuilder);
  taskService = inject(TaskService);

  taskForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
  });

  onSubmit() {
    if (this.taskForm.valid) {
      const title = this.taskForm.value.title ?? '';
      const description = this.taskForm.value.description ?? '';

      this.taskService.addTask(title, description);
      this.taskForm.reset();
    } else {
      this.taskForm.markAllAsTouched();
    }
  }
}