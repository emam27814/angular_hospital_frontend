import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Role } from '../models/role.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RoleService {

  private baseUrl = 'http://localhost:8080/api/roles';


constructor(private http: HttpClient) {}


getAllRoles(): Observable<Role[]> {
return this.http.get<Role[]>(this.baseUrl);
}


createRole(role: Role): Observable<Role> {
return this.http.post<Role>(this.baseUrl, role);
}


updateRole(id: number, role: Role): Observable<Role> {
return this.http.put<Role>(`${this.baseUrl}/${id}`, role);
}


deleteRole(id: number): Observable<void> {
return this.http.delete<void>(`${this.baseUrl}/${id}`);
}

}
