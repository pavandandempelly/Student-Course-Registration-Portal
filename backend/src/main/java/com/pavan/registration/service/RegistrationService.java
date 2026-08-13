package com.pavan.registration.service;

import com.pavan.registration.entity.Course;
import com.pavan.registration.entity.Registration;
import com.pavan.registration.entity.Student;
import com.pavan.registration.repository.CourseRepository;
import com.pavan.registration.repository.RegistrationRepository;
import com.pavan.registration.repository.StudentRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RegistrationService {
    private final RegistrationRepository registrationRepository;
    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;

    public RegistrationService(RegistrationRepository registrationRepository,
                               StudentRepository studentRepository,
                               CourseRepository courseRepository) {
        this.registrationRepository = registrationRepository;
        this.studentRepository = studentRepository;
        this.courseRepository = courseRepository;
    }

    public List<Registration> getAll() {
        return registrationRepository.findAll();
    }

    public Registration register(Long studentId, Long courseId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        if (registrationRepository.existsByStudentIdAndCourseId(studentId, courseId))
            throw new RuntimeException("Student is already registered for this course");

        long enrolled = registrationRepository.countByCourseId(courseId);
        if (enrolled >= course.getCapacity())
            throw new RuntimeException("Course capacity is full");

        return registrationRepository.save(new Registration(student, course));
    }

    public void cancel(Long id) {
        if (!registrationRepository.existsById(id))
            throw new RuntimeException("Registration not found");
        registrationRepository.deleteById(id);
    }

    public List<Registration> getByStudent(Long studentId) {
        return registrationRepository.findByStudentId(studentId);
    }
}
