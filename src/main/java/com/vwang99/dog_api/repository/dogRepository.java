package com.vwang99.dog_api.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import com.vwang99.dog_api.entity.Dog;

@Repository
public interface dogRepository extends JpaRepository<Dog, Long> {
    List<Dog> findByBreed(String breed);
    List<Dog> findByNameContaining(String name);
}
