package com.vwang99.dog_api.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import com.vwang99.dog_api.entity.Dog;
import com.vwang99.dog_api.repository.dogRepository;

@Service
public class dogService {

    @Autowired
    private dogRepository dogRepository;

    public List<Dog> getAllDogs() {
        return dogRepository.findAll();
    }

    public Optional<Dog> getDogById(Long id) {
        return dogRepository.findById(id);
    }

    public Dog addDog(Dog dog) {
        return dogRepository.save(dog);
    }

    public Dog updateDog(Long id, Dog updatedDog) {
        return dogRepository.findById(id).map(d -> {
            d.setName(updatedDog.getName());
            d.setDescription(updatedDog.getDescription());
            d.setBreed(updatedDog.getBreed());
            d.setAge(updatedDog.getAge());
            d.setActiveDate(updatedDog.getActiveDate());
            return dogRepository.save(d);
        }).orElse(null);
    }

    public void deleteDog(Long id) {
        dogRepository.deleteById(id);
    }

    public List<Dog> getDogsByBreed(String breed) {
        return dogRepository.findByBreed(breed);
    }

    public List<Dog> searchDogsByName(String name) {
        return dogRepository.findByNameContaining(name);
    }
}
