import { httpClient } from '../api/httpCLient';

export const taskApi = {
    findAll: () => httpClient.get('/task').then(res => res.json()),
    
    updateTask: (id: number | string, data: any) => 
    httpClient.put(`/task/${id}`, { body: data }).then(res => res.json()),
    createTask: (data: any) => 
    httpClient.post(`/task`, { body: data }).then(res => res.json()),
    
    remove: (id: number | string) => httpClient.delete(`/task/${id}`)
};