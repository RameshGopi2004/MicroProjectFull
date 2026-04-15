package com.scrumtracker.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
    private final JavaMailSender mailSender;

    @Value("${app.frontend.change-password-url}")
    private String changePasswordUrl;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendTemporaryPassword(String email, String name, String tempPassword) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Scrum Tracker Temporary Password");
        message.setText("Hello " + name + ",\n\nYour temporary password is: " + tempPassword +
                "\nPlease login and change your password immediately.\nChange password URL: " + changePasswordUrl);
        mailSender.send(message);
    }
}
