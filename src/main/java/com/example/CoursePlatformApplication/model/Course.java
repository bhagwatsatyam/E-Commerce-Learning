package com.example.CoursePlatformApplication.model;


import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;

@Data
@Document(collection = "courses")
public class Course {
    @Id
    private String id;
    private String title;
    private String description;
    private String instructor;
    private int duration; // in hours
    private String category;
    private String level; // e.g., Beginner, Intermediate, Advanced
    private List<Review> reviews;

    @Data
    public static class Review {
        private String username;
        private int rating;
        private String comment;
    }
}

