package com.example.CoursePlatformApplication.controller;


import com.example.CoursePlatformApplication.model.Course;
import com.example.CoursePlatformApplication.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = "*")
public class CourseController {

        @Autowired
    private final CourseRepository courseRepository;

    public CourseController(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @GetMapping
    public List<Course> getAllCourses(
            @RequestParam Optional<String> category,
            @RequestParam Optional<String> level) {
        if (category.isPresent()) {
            return courseRepository.findByCategory(category.get());
        }
        if (level.isPresent()) {
            return courseRepository.findByLevel(level.get());
        }
        return courseRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Course> getCourseById(@PathVariable String id) {
        return courseRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Endpoint for AI recommendations (placeholder)
    @GetMapping("/recommendations")
    public List<Course> getRecommendations(@RequestParam String userId) {
        // In a real application, you would have an AI service here
        // that takes user preferences or history and returns recommended course IDs.
        // For this prototype, we'll return a few popular courses.
        return courseRepository.findAll().stream().limit(3).toList();
    }
}

