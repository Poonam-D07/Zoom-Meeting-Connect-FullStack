package com.poonam.meetingconnect.repository;

import com.poonam.meetingconnect.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

/*// JpaRepository provides built-in CRUD methods
// User = Entity type
// Long = Primary key type
* */
public interface UserRepository extends JpaRepository<User,Long> {
    // Finds a user by their email address
    // Spring Data JPA automatically generates the implementation
    User findByEmail(String email);
}
