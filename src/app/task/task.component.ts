import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent {
    
  task:any[]=[];
  filterTask:any[]=[];
  error:string="";
  completeFilter:string='ALL';
  priorityFilter:string='ALL';
  username:string='';

usernameMap: { [taskId: number]: string } = {};
  
    constructor(private apiService:ApiService,private router:Router)
    {

    }

   ngOnInit()
   {
      if(!this.apiService.isAuntheticated())
      {
        this.router.navigate(['/login']);

      }
       this.fetchTask();
        this.getCurrentUser();
   }

   fetchTask()
   {
     this.apiService.getAllMyTasks().subscribe(
          (resp)=>{
            if(resp.statusCode==200)
            {
              this.task=resp.data;
             this.filterTask=resp.data;
             console.log(this.task.length);
             console.log(this.task);
            }
            else{
              this.error="Error in fetching tasks";
            }
            if(this.task.length==0)
            {
              this.error="No Tasks";
            }
          },
          (err)=>{
            this.error= "token expired,please login again";
          }
     );
   }

   applyFilters()
   {
     let result=this.task;
           if(this.completeFilter!='ALL')
           {
              this.apiService.getTaskByCompletionFilter(this.completeFilter==='COMPLETED').subscribe(
                    (resp)=>{
                        if(resp.statusCode===200)
                          {
                             result=resp.data;
                             if(this.priorityFilter!='ALL')
                             {
                               this.applyPriorityFilter(result);
                             }
                             else{
                              this.filterTask=result;
                             }
                          }
                         

                    },
                    (err)=>{
                      this.error=err.message;
                    }
              );
           }else if(this.priorityFilter!='ALL')
           {
             this.applyPriorityFilter(result);
           }else{
            this.filterTask=result;
           }

   }

   applyPriorityFilter(pTask:any)
   {
    let priorityResult:any;
     this.apiService.getTaskByPriority(this.priorityFilter).subscribe(
        (resp)=>{
            if(resp.statusCode===200)
            {
                priorityResult=resp.data;
                 if(this.completeFilter!='ALL')
                 {
                  pTask =  pTask.filter((t:any)=> priorityResult.some((pt:any)=>pt.id===t.id));
                 }
                 else{
                  pTask=resp.data;
                 }
                 this.filterTask=pTask;
            }
        },(err)=>{
          this.error=err.message;
        }
     );   
   }


  toggleComplete(taskList:any)
  {
      console.log("BEFORE TOGGLE:", taskList.id +" "+taskList.description+" "+taskList.dueDate+" "+taskList.completed); 

       this.apiService.updateTask({
         id: taskList.id,
         completed:!taskList.completed
         } ).subscribe(
        (resp)=>{
           if(resp.statusCode===200)
           {

            this.task = this.task.map(t =>
            t.id === taskList.id ? { ...t, completed: !t.completed } : t
          );
          this.applyFilters();
           }
        },
        (err)=>{
          this.error=err.message || "error updating task";
        }

       );
  }
   getUsername(id: number) {
  // If already fetched, just return it
  if (this.usernameMap[id]) {
    return this.usernameMap[id];
  }

  // Otherwise, fetch from backend
  this.apiService.getUSernamefromTaskTable(id).subscribe(
    (resp) => {
      this.usernameMap[id] = resp.data; // store result
    },
    (err) => {
      this.usernameMap[id] = "Error fetching";
    }
  );

  return "Loading..."; // temporary text until API responds
}
currentUser: string = '';
  getCurrentUser()
  {
    console.log("current user");
    return this.apiService.getCurrentLoginuser().subscribe(
      (resp)=>{
         console.log("username is "+resp);
         this.currentUser=resp.username;
         return this.currentUser;
      }
    );
  }

}
