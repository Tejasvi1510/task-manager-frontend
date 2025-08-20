import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-taskform',
  templateUrl: './taskform.component.html',
  styleUrls: ['./taskform.component.css']
})
export class TaskformComponent {

  taskForm!:FormGroup;
  error:string='';
  taskId:any;
  isEdit!:boolean;
  userList:any;
  selectedUser!:string;
  editId:any;
  

  constructor(private apiService:ApiService,private router:Router,private fb:FormBuilder,private arouter:ActivatedRoute)
  {
    this.taskForm=this.fb.group({
       title:['',Validators.required],
       description:[''],
       dueDate:[''],
       priority:['MEDIUM'],
       completed:[false]
    });
     
  }
  ngOnInit()
  {
    
     this.apiService.getAllUsers().subscribe(
      (resp)=>{
        this.userList=resp.data;
        console.log(this.userList);
      },
      (err)=>{
        this.error="eror in fetchibg users";
      }
     );
     this.editId=this.arouter.snapshot.params['id'];
     
      this.isEdit=!!this.editId;
      if(this.isEdit && this.editId)
      {
          this.fetchTask(this.editId);
      }
      console.log("Edit TaskId "+ this.editId);

  }

  getIdByUsername(username:string)
  {
    this.apiService.getIdByUsername(username).subscribe(
       (resp)=>{
         this.taskId=resp.data;
         console.log("Id is "+this.taskId);
       }
    );

  }

  fetchTask(tid:any)
  {
     
      this.apiService.getTaskById(tid).subscribe(
           (resp)=>{
                    if(resp.statusCode===200)
                    {
                     this.taskForm.patchValue({
                      title:resp.data.title,
                      description:resp.data.description,
                      dueDate:this.formatDateForInput(resp.data.dueDate),
                      priority:resp.data.priority,
                      completed:resp.data.completed
                     });
                    }else{
                      this.error="Error in fetching task";
                    }
           },
           (err)=>{
            this.error=err.message || "error in fetching task";
           }
      ); 
  }

   formatDateForInput(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  }


  onSubmit()
  {
    if(this.taskForm.invalid)
    {
      this.error="Title is required";
      return;
    }
    //clear previous error
    this.error='';
    const formData=this.taskForm.value;
    formData.id = this.editId; 
     if(this.isEdit && this.editId)
     {
       console.log("TID id :"+this.editId);
        this.apiService.updateTask(formData).subscribe(
           (resp)=>{
              if(resp.statusCode===200)
              {
                 this.router.navigate(['/task']);
              }
              else{
                this.error="error in updating task";
              }

           },
           (err)=>{
             this.error=err.message;
           }
        );
     }
     else{
        // this.apiService.createTask(formData).subscribe(
        //    (resp)=>{
        //           this.router.navigate(['/task']);
        //    },
        //    (err)=>{
        //          this.error="Error in creating task";
        //    }
        // );
          
        this.apiService.createTask(formData,this.taskId).subscribe(
           (resp)=>{
                  this.router.navigate(['/task']);
           },
           (err)=>{
                 this.error="Error in creating task";
           }
        );


     }
   }

    onDelete()
    {
       if(!this.editId)
       {
        return;
       }
       if(confirm("Are you sure you want to delete this task with Task id : "+`${this.editId}` ))
       {
          this.apiService.deleteTaskById(this.editId).subscribe(
            (resp)=>{
                 this.router.navigate([`/task`]);
            },
            (err)=>{
               this.error="error in deleteing task";
            }
          );

       }
    }

}
