package com.multi_purpose.booking_app.repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.multi_purpose.booking_app.enums.AppointmentStatus;
import com.multi_purpose.booking_app.model.Appointment;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByProviderNameAndAppointmentDate(String providerName, LocalDate appointmentDate);

    List<Appointment> findByCustomerPhone(String customerPhone);

    List<Appointment> findByStatus(AppointmentStatus status);

    List<Appointment> findByAppointmentDate(LocalDate date);

    @Query("SELECT CASE WHEN COUNT(a) > 0 THEN true ELSE false END FROM Appointment a " +
            "WHERE a.providerName = :providerName " +
            "AND a.appointmentDate = :date " +
            "AND a.status <> :excludedStatus " +
            "AND (a.startTime < :endTime AND a.endTime > :startTime)")
    boolean existsConflictingAppointment(
            @Param("providerName") String providerName,
            @Param("date") LocalDate date,
            @Param("startTime") LocalTime startTime,
            @Param("endTime") LocalTime endTime,
            @Param("excludedStatus") AppointmentStatus excludedStatus);
}
