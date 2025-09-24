package com.example.CoursePlatformApplication.repository;

//package com.example.courseplatform.repository;

import com.example.CoursePlatformApplication.model.Enrollment;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface EnrollmentRepository extends MongoRepository<Enrollment, String> {
    List<Enrollment> findByUserId(String userId);
}
