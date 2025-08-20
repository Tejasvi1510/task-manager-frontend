import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  baseUrl="http://localhost:8080";
  constructor(private http:HttpClient) { }

  saveToken(token:string)
  {
    localStorage.setItem("token",token);
  }
  getToken():string | null
  {
    return localStorage.getItem("token");
  }
  isAuntheticated():boolean
  {
    return !!localStorage.getItem("token");
  }
  logout()
  {
    localStorage.removeItem("token");
  }
  getHeader():HttpHeaders
  {
    const token=this.getToken();
    return new HttpHeaders({
      Authorization : `Bearer ${token}`,
      "Content-Type" : "application/json"
    })
  }

  registerUser(data:any):Observable<any>
  {
    return this.http.post(`${this.baseUrl}/api/auth/signup`,data);
  }
  loginUSer(data:any):Observable<any>
  {
      return this.http.post(`${this.baseUrl}/api/auth/login`,data);
  }
  getAllMyTasks():Observable<any>
  {
    return this.http.get(`${this.baseUrl}/task`,{headers:this.getHeader()});
  }
  getTaskByCompletionFilter(completed: boolean):Observable<any> {
    return this.http.get(`${this.baseUrl}/task/status?c=${completed}`, {
      headers: this.getHeader()
    });
  }

  getTaskByPriority(priority:string):Observable<any>
  {
    return this.http.get(`${this.baseUrl}/task/priority/${priority}`,{headers:this.getHeader()});
  }
  updateTask(task:any):Observable<any>
  {
    return this.http.put(`${this.baseUrl}/task`,task,{headers:this.getHeader()});
  }
  getTaskById(id:any):Observable<any>
  {
      return this.http.get(`${this.baseUrl}/task/${id}`,{headers:this.getHeader()});
  }
  createTask(task:any,id:any):Observable<any>
  {
     return this.http.post(`${this.baseUrl}/task/${id}`,task,{headers: this.getHeader()});
  }
  deleteTaskById(id:any)
  {
      return this.http.delete(`${this.baseUrl}/task/${id}`,{headers : this.getHeader()});
  }
  getUSernamefromTaskTable(id:any):Observable<any>
  {
     return this.http.get(`${this.baseUrl}/task/username/${id}`,{headers : this.getHeader() });
  }
  getCurrentLoginuser():Observable<any>
  {
    return this.http.get(`${this.baseUrl}/api/auth/currentUser`,{headers:this.getHeader()});  
  }
  getAllUsers():Observable<any>
  {
    return this.http.get(`${this.baseUrl}/api/auth/getAllUsers`,{headers : this.getHeader()});
  }
  getIdByUsername(username:string):Observable<any>
  {
    return this.http.get(`${this.baseUrl}/api/auth/${username}`,{headers : this.getHeader()});
  }
}
