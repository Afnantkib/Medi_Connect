package com.mediconnect.repository;

import com.mediconnect.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, String> {
    Optional<Doctor> findByUserId(String userId);
    
    @Query("SELECT d FROM Doctor d WHERE " +
           "(:specialty IS NULL OR d.specialty ILIKE %:specialty%) AND " +
           "(:location IS NULL OR d.clinicAddress ILIKE %:location%)")
    List<Doctor> findDoctorsByFilters(@Param("specialty") String specialty, 
                                    @Param("location") String location);
}