package com.poonam.meetingconnect.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@ToString
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;
private String name;

@Column(unique = true, nullable = false)
private String email;

@Column(nullable = false)
private String password;
private LocalDateTime createdAt;
private LocalDateTime updatedAt;

    // Runs before a new entity is inserted into the database
@PrePersist
    protected void onCreate(){
    createdAt = LocalDateTime.now();

    // Initially, creation and update time are the same
    updatedAt = createdAt;
}
    // Runs before an existing entity is updated
@PreUpdate
    protected void onUpdate(){
    updatedAt = LocalDateTime.now();
}
}

