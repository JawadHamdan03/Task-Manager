import { Injectable, signal } from '@angular/core';

type Task = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
};

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasksSignal = signal<Task[]>([
    {
      id:1,
      title :"Learn Angular Basics",
      description:"Understand components, services and routing.",
      completed :true,
      createdAt:new Date("2024-05-01")
    },
       {
      id:2,
      title :"Learn .NET Basics",
      description:"Understand C#, SQL Server and API.",
      completed :true,
      createdAt:new Date("2024-08-01")
    }
  ]);



  tasks= this.tasksSignal.asReadonly();


  getTask(id :number){
    return this.tasks().find((task) => task.id === id)
  }


  addTask(title : string, description:string)
  {
    const currentTasks = this.tasks();
    const nextId = currentTasks.length > 0
      ? Math.max(...currentTasks.map((task) => task.id)) + 1
      : 1;

    const newTask = {
      id: nextId,
      title,
      description,
      completed:false,
      createdAt: new Date()
    }
    this.tasksSignal.update((task)=> [...task,newTask]);
  }

  deleteTask(id: number) {
    this.tasksSignal.update((tasks) => tasks.filter((task) => task.id !== id));
  }

  
}
