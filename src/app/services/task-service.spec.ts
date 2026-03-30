import { TestBed } from '@angular/core/testing';

import { TaskService } from './task-service';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return the task matching the requested id', () => {
    const task = service.getTask(2);

    expect(task).toBeTruthy();
    expect(task?.id).toBe(2);
    expect(task?.title).toBe('Learn .NET Basics');
  });

  it('should create a task with a unique id and retrieve it by id', () => {
    service.addTask('Write tests', 'Add integration tests for task flow.');

    const addedTask = service.getTask(3);

    expect(addedTask).toBeTruthy();
    expect(addedTask?.id).toBe(3);
    expect(addedTask?.title).toBe('Write tests');
  });

  it('should delete a task by id', () => {
    service.deleteTask(1);

    expect(service.getTask(1)).toBeUndefined();
    expect(service.tasks().length).toBe(1);
  });
});
