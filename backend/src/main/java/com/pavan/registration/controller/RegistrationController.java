package com.pavan.registration.controller;

import com.pavan.registration.entity.Registration;
import com.pavan.registration.service.RegistrationService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/registrations")
@CrossOrigin(origins = "http://localhost:5173")
public class RegistrationController {
    private final RegistrationService service;

    public RegistrationController(RegistrationService service) { this.service = service; }

    @GetMapping public List<Registration> getAll() { return service.getAll(); }

    @GetMapping("/student/{studentId}")
    public List<Registration> getByStudent(@PathVariable Long studentId) {
        return service.getByStudent(studentId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Registration register(@RequestBody Map<String, Long> request) {
        return service.register(request.get("studentId"), request.get("courseId"));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void cancel(@PathVariable Long id) { service.cancel(id); }
}
