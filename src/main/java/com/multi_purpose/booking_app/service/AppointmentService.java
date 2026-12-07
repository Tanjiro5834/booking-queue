package com.multi_purpose.booking_app.service;

import org.springframework.stereotype.Service;

import com.multi_purpose.booking_app.enums.AppointmentStatus;
import com.multi_purpose.booking_app.model.Appointment;
import com.multi_purpose.booking_app.repository.AppointmentRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AppointmentService {
    private final AppointmentRepository appointmentRepository;

    @Transactional
    public Appointment createAppointment(Appointment appointment) {
        if (!isSlotAvailable(
                appointment.getProviderName(),
                appointment.getAppointmentDate(),
                appointment.getStartTime(),
                appointment.getEndTime())) {
            throw new RuntimeException("Slot is already taken for this provider.");
        }

        appointment.setStatus(AppointmentStatus.PENDING);
        appointment.setQueueNumber(generateQueueNumber(appointment));
        return appointmentRepository.save(appointment);
    }

    @Transactional
    public Appointment updateAppointment(Long id, Appointment updated) {
        Appointment existing = getAppointmentById(id);

        boolean slotChanged = !existing.getAppointmentDate().equals(updated.getAppointmentDate()) ||
                !existing.getStartTime().equals(updated.getStartTime()) ||
                !existing.getEndTime().equals(updated.getEndTime()) ||
                !existing.getProviderName().equals(updated.getProviderName());

        if (slotChanged && !isSlotAvailable(
                updated.getProviderName(),
                updated.getAppointmentDate(),
                updated.getStartTime(),
                updated.getEndTime())) {
            throw new RuntimeException("New slot is already taken for this provider.");
        }

        existing.setAppointmentDate(updated.getAppointmentDate());
        existing.setStartTime(updated.getStartTime());
        existing.setEndTime(updated.getEndTime());
        existing.setProviderName(updated.getProviderName());
        existing.setCustomerName(updated.getCustomerName());
        existing.setCustomerPhone(updated.getCustomerPhone());
        existing.setCustomerEmail(updated.getCustomerEmail());
        existing.setServiceType(updated.getServiceType());

        return appointmentRepository.save(existing);
    }

    public List<Appointment> getAppointmentsByDate(LocalDate date) {
        return appointmentRepository.findByAppointmentDate(date);
    }

    public List<Appointment> getAppointmentsByProviderAndDate(String providerName, LocalDate date) {
        return appointmentRepository.findByProviderNameAndAppointmentDate(providerName, date);
    }

    public Appointment getAppointmentById(Long id) {
        return appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + id));
    }

    @Transactional
    public Appointment completeAppointment(Long id) {
        Appointment appointment = getAppointmentById(id);
        appointment.setStatus(AppointmentStatus.COMPLETED);
        return appointmentRepository.save(appointment);
    }

    @Transactional
    public Appointment cancelAppointment(Long id) {
        Appointment appointment = getAppointmentById(id);
        appointment.setStatus(AppointmentStatus.CANCELLED);
        return appointmentRepository.save(appointment);
    }

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    @Transactional
    public void deleteAppointment(Long id) {
        Appointment appointment = getAppointmentById(id);
        appointmentRepository.delete(appointment);
    }

    public boolean isSlotAvailable(String providerName, LocalDate date, LocalTime start, LocalTime end) {
        return !appointmentRepository.existsConflictingAppointment(providerName, date, start, end,
                AppointmentStatus.CANCELLED);
    }

    private Integer generateQueueNumber(Appointment appointment) {
        long count = appointmentRepository.findByProviderNameAndAppointmentDate(
                appointment.getProviderName(), appointment.getAppointmentDate()).size();
        return (int) count + 1;
    }
}
