package com.pavan.registration.service;

import com.pavan.registration.entity.Course;
import com.pavan.registration.repository.CourseRepository;
import com.pavan.registration.repository.RegistrationRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CourseService {
    private final CourseRepository courseRepository;
    private final RegistrationRepository registrationRepository;

    public CourseService(CourseRepository courseRepository, RegistrationRepository registrationRepository) {
        this.courseRepository = courseRepository;
        this.registrationRepository = registrationRepository;
    }

    public List<Course> getAll() { return courseRepository.findAll(); }

    public Course getById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found: " + id));
    }

    public Course create(Course course) {
        if (courseRepository.findByCode(course.getCode()).isPresent())
            throw new RuntimeException("Course code already exists");
        return courseRepository.save(course);
    }

    public Course update(Long id, Course input) {
        Course course = getById(id);
        long enrolled = registrationRepository.countByCourseId(id);
        if (input.getCapacity() < enrolled)
            throw new RuntimeException("Capacity cannot be less than current enrollment: " + enrolled);
        course.setName(input.getName());
        course.setCode(input.getCode());
        course.setCapacity(input.getCapacity());
        return courseRepository.save(course);
    }

    public void delete(Long id) {
        if (!courseRepository.existsById(id))
            throw new RuntimeException("Course not found: " + id);
        courseRepository.deleteById(id);
    }
}
