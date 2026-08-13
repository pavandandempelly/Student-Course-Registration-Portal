package com.pavan.registration.service;

import com.pavan.registration.entity.Student;
import com.pavan.registration.repository.StudentRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StudentService {
    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<Student> getAll() { return repository.findAll(); }

    public Student getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found: " + id));
    }

    public Student create(Student student) {
        if (repository.findByEmail(student.getEmail()).isPresent())
            throw new RuntimeException("Email already registered");
        return repository.save(student);
    }

    public Student update(Long id, Student input) {
        Student student = getById(id);
        student.setName(input.getName());
        student.setEmail(input.getEmail());
        return repository.save(student);
    }

    public void delete(Long id) {
        if (!repository.existsById(id))
            throw new RuntimeException("Student not found: " + id);
        repository.deleteById(id);
    }
}
