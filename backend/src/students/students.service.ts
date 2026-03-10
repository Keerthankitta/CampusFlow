import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

export interface Student {
  id: string;
  name: string;
  email: string;
  age: number;
  phone?: string;
  department?: string;
  gender?: string;
  address?: string;
}

@Injectable()
export class StudentsService {
  private students: Student[] = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      age: 22,
      phone: '+1 555 123 4567',
      department: 'Computer Science',
      gender: 'Male',
      address: '123 Tech Ave',
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      age: 21,
      phone: '+1 555 987 6543',
      department: 'Engineering',
      gender: 'Female',
      address: '456 Innovation Blvd',
    },
  ];

  private nextId = 3;

  findAll(): Student[] {
    return this.students;
  }

  create(dto: CreateStudentDto): Student {
    const id = String(this.nextId++);
    const student: Student = {
      id,
      name: dto.name,
      email: dto.email,
      age: dto.age,
      phone: dto.phone ?? '',
      department: dto.department ?? '',
      gender: dto.gender ?? '',
      address: dto.address ?? '',
    };
    this.students.push(student);
    return student;
  }

  update(id: string, dto: UpdateStudentDto): Student | null {
    const index = this.students.findIndex((s) => s.id === id);
    if (index === -1) return null;
    this.students[index] = {
      ...this.students[index],
      ...dto,
    };
    return this.students[index];
  }

  remove(id: string): boolean {
    const index = this.students.findIndex((s) => s.id === id);
    if (index === -1) return false;
    this.students.splice(index, 1);
    return true;
  }
}
