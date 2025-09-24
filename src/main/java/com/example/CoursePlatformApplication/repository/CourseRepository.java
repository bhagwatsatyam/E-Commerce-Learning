package com.example.CoursePlatformApplication.repository;
//package com.example.courseplatform.repository;

import com.example.CoursePlatformApplication.model.Course;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface CourseRepository extends MongoRepository<Course, String> {
    List<Course> findByCategory(String category);
    List<Course> findByLevel(String level);
}
